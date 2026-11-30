import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Static export: the whole site is plain HTML/CSS/JS in `out/`, so it runs on
// Netlify (see netlify.toml) or any static host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  images: {
    // Photos are pre-sized to 480 / 960 / 1600 px WebP in public/photos.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 960, 1600],
    imageSizes: [240],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX({})(nextConfig);
