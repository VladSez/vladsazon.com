"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Serves `next/image` sources through ImageKit's URL transforms, so each
 * `srcset` entry is resized and recompressed on ImageKit's CDN instead of
 * shipping the full-size original. Sources on other hosts pass through as-is.
 *
 * Docs: https://imagekit.io/docs/image-transformation
 */
export default function imageKitLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  if (!src.startsWith("https://ik.imagekit.io/")) {
    return src;
  }

  const url = new URL(src);
  // `c-at_max` never upscales past the original, so wide srcset entries on
  // high-DPI screens don't download a blown-up copy of a smaller image.
  url.searchParams.set("tr", `w-${width},q-${quality ?? 80},c-at_max`);
  return url.toString();
}
