// Runs after `next build`. Originals in `public` are never modified:
// next/image variants (see lib/image-loader.ts) are generated from them, and the
// other files in `out/images` are recompressed in place, keeping path and format.
const { existsSync, mkdirSync, readdirSync } = require("fs");
const { readFile, writeFile } = require("fs/promises");
const { dirname, extname, join, relative } = require("path");
const sharp = require("sharp");
const { optimize } = require("svgo");
const {
  AVIF_QUALITY,
  DEFAULT_QUALITY,
  RASTER_EXTENSIONS,
  VARIANT_URL,
  variantPath
} = require("../../lib/image-loader.ts");
const { images } = require("../../next.config.mjs").default;

const PUBLIC_DIR = join(process.cwd(), "public");
const OUTPUT_DIR = join(process.cwd(), "out");
const IMAGES_DIR = join(OUTPUT_DIR, "images");
const MAX_DIMENSION = 2560;
const RECOMPRESS_QUALITY = 80;
const MIN_SAVING = 0.1;
const CONCURRENCY = 4;

await (async function optimizeImages() {
  if (!existsSync(IMAGES_DIR)) {
    console.error("❌ Output directory 'out/images' not found.");
    process.exit(1);
  }

  await generateVariants();
  await recompressInPlace();
})();

// Every width is generated for each image found, because next/image can pick
// widths the HTML never names, e.g. when `sizes` changes after a click.
async function generateVariants() {
  const sources = new Map();
  for (const file of listFiles(OUTPUT_DIR)) {
    if (!/\.(html|txt|js)$/.test(file)) continue;
    for (const [, stem, , quality, format] of (
      await readFile(file, "utf8")
    ).matchAll(VARIANT_URL)) {
      sources.set(`${stem}|${quality ?? ""}|${format}`, {
        stem,
        quality,
        format
      });
    }
  }

  const widths = [...images.imageSizes, ...images.deviceSizes];
  const variants = [...sources.values()].flatMap((source) =>
    widths.map((width) => ({ ...source, width }))
  );

  let bytes = 0;
  await runInParallel(variants, async ({ stem, width, quality, format }) => {
    const original = findOriginal(stem);
    if (!original) {
      throw new Error(
        `No original image for /_img${stem} (looked for ${stem}.*)`
      );
    }

    const variant = await sharp(original)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      [format]({
        quality: Number(
          quality ?? (format === "avif" ? AVIF_QUALITY : DEFAULT_QUALITY)
        ),
        effort: 6
      })
      .toBuffer();
    const target = join(
      OUTPUT_DIR,
      variantPath(stem, width, Number(quality), format)
    );
    mkdirSync(dirname(target), { recursive: true });
    await writeFile(target, variant);
    bytes += variant.length;
  });

  console.log(
    `✅ Image variants generated: ${variants.length} files for ${sources.size} images, ${toMB(bytes)} MB`
  );
}

function findOriginal(stem) {
  for (const root of [PUBLIC_DIR, OUTPUT_DIR]) {
    for (const extension of RASTER_EXTENSIONS) {
      for (const candidate of [extension, extension.toUpperCase()]) {
        const path = join(root, stem + candidate);
        if (existsSync(path)) return path;
      }
    }
  }
  return null;
}

async function recompressInPlace() {
  let before = 0;
  let after = 0;
  await runInParallel(listFiles(IMAGES_DIR), async (file) => {
    const name = relative(IMAGES_DIR, file);
    const source = await readFile(file);
    const optimized = await optimizeImage(name, source).catch((error) => {
      console.warn(`⚠️ Skipped ${name}: ${error.message}`);
      return null;
    });

    before += source.length;
    if (!optimized || optimized.length > source.length * (1 - MIN_SAVING)) {
      after += source.length;
      return;
    }

    after += optimized.length;
    await writeFile(file, optimized);
  });

  console.log(
    `✅ Images recompressed: ${toMB(before)} MB -> ${toMB(after)} MB`
  );
}

async function optimizeImage(name, source) {
  const extension = extname(name).toLowerCase();
  if (extension === ".svg") return optimizeSvg(source);
  if (!RASTER_EXTENSIONS.includes(extension)) return null;

  const { pages = 1 } = await sharp(source).metadata();
  if (pages > 1) return null; // animated: sharp would keep only the first frame

  const image = sharp(source).rotate().resize({
    width: MAX_DIMENSION,
    height: MAX_DIMENSION,
    fit: "inside",
    withoutEnlargement: true
  });

  if (extension === ".png") {
    const [palette, lossless] = await Promise.all([
      image.clone().png({ palette: true, quality: 90, effort: 10 }).toBuffer(),
      image.clone().png({ compressionLevel: 9, effort: 10 }).toBuffer()
    ]);
    return palette.length < lossless.length ? palette : lossless;
  }

  if (extension === ".webp") {
    return image.webp({ quality: RECOMPRESS_QUALITY, effort: 6 }).toBuffer();
  }

  return image.jpeg({ quality: RECOMPRESS_QUALITY, mozjpeg: true }).toBuffer();
}

async function optimizeSvg(source) {
  let svg = source.toString("utf8");

  const embeddedImages = svg.matchAll(
    /<image\b[^>]*\bid="([^"]+)"[^>]*xlink:href="(data:image\/(?:png|jpe?g);base64,([A-Za-z0-9+/=]+))"[^>]*\/>/g
  );
  for (const [, id, dataUri, base64] of embeddedImages) {
    const box = findPatternBox(svg, id);
    if (!box) continue;

    const raster = Buffer.from(base64, "base64");
    const { width, height } = await sharp(raster).metadata();
    // PNG rather than WebP: not every SVG renderer decodes WebP data URIs.
    const resized = await sharp(raster)
      .resize({
        width: Math.min(width, Math.ceil(box.width * 2)),
        height: Math.min(height, Math.ceil(box.height * 2)),
        fit: "fill"
      })
      .png({ palette: true, quality: 95, effort: 10 })
      .toBuffer();
    if (resized.length < raster.length) {
      svg = svg.replace(
        dataUri,
        `data:image/png;base64,${resized.toString("base64")}`
      );
    }
  }

  const { data } = optimize(svg, {
    multipass: true,
    plugins: [
      {
        name: "preset-default",
        // the default rounding distorts the tiny scale() of embedded bitmaps
        params: {
          overrides: {
            convertTransform: { transformPrecision: 7, floatPrecision: 6 }
          }
        }
      }
    ]
  });
  return Buffer.from(data);
}

// The rendered size of an embedded raster is the shape filled with its <pattern>.
function findPatternBox(svg, imageId) {
  const patternId = new RegExp(
    `<pattern\\b[^>]*id="([^"]+)"[^>]*>\\s*<use xlink:href="#${imageId}"`
  ).exec(svg)?.[1];
  if (!patternId) return null;

  const shape = new RegExp(
    `<[a-z]+\\b[^>]*fill="url\\(#${patternId}\\)"[^>]*>`
  ).exec(svg)?.[0];
  if (!shape) return null;

  const attribute = (key) =>
    parseFloat(new RegExp(`\\s${key}="([\\d.]+)"`).exec(shape)?.[1]);
  const radius = attribute("r");
  const width = radius ? radius * 2 : attribute("width");
  const height = radius ? radius * 2 : attribute("height");
  return width && height ? { width, height } : null;
}

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

async function runInParallel(items, task) {
  const queue = [...items];
  const worker = async () => {
    while (queue.length) await task(queue.shift());
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
}

function toMB(bytes) {
  return (bytes / 1024 / 1024).toFixed(1);
}
