"use client";

const widths = [480, 960, 1600];

/** Maps next/image requests to the pre-generated WebP files in public/photos. */
export default function photoLoader({ src, width }: { src: string; width: number }) {
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return `${src}-${w}.webp`;
}
