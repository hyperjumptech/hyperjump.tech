/* eslint-disable @next/next/no-img-element */
import { andManyMore, trustedBy } from "@/locales/.generated/server";
import type { SupportedLanguage } from "@/locales/.generated/types";

const LOGOS = [
  { src: "/images/smdd/1engage.png", alt: "1engage" },
  { src: "/images/smdd/amman.png", alt: "AMMAN" },
  { src: "/images/smdd/aruna.png", alt: "Aruna" },
  { src: "/images/smdd/ausvet.svg", alt: "Ausvet" },
  { src: "/images/smdd/btn.jpg", alt: "Bank BTN" },
  { src: "/images/smdd/idn-media.png", alt: "IDN Media" },
  { src: "/images/smdd/ismaya.png", alt: "Ismaya" },
  { src: "/images/smdd/myrep.webp", alt: "MyRepublic" },
  { src: "/images/smdd/prakerja.png", alt: "Prakerja" },
  { src: "/images/smdd/sdn.png", alt: "SDN Distribution" },
  { src: "/images/smdd/smdv.png", alt: "SMDV" },
  { src: "/images/smdd/trimegah.svg", alt: "Trimegah" }
];

export default function TrustedBy({ lang }: { lang: SupportedLanguage }) {
  return (
    <section>
      <h1 className="my-4 mb-8 text-2xl leading-tight font-bold xl:text-5xl">
        {trustedBy(lang)}
      </h1>
      <div className="mb-8 grid w-full grid-cols-3 items-center justify-center gap-4 text-center xl:grid-cols-6">
        {LOGOS.map(({ src, alt }) => (
          <div key={src} className="flex items-center justify-center">
            <img
              loading="lazy"
              decoding="async"
              src={src}
              alt={alt}
              className="h-12 w-auto self-center object-contain px-4 py-2 grayscale filter transition-all duration-150 hover:grayscale-0"
            />
          </div>
        ))}
      </div>
      <p className="mb-4 text-center text-gray-300">{andManyMore(lang)}</p>
    </section>
  );
}
