"use client";

import Image, { type ImageProps } from "next/image";

import { avifImageLoader } from "@/lib/image-loader";

// A client component because server components can't pass the loader function.
export default function ScreenshotImage(props: Omit<ImageProps, "loader">) {
  return <Image {...props} loader={avifImageLoader} />;
}
