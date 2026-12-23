import type { NextConfig } from "next";

// `STATIC_EXPORT=1 npm run build` writes a plain HTML copy to /out. Vercel does not need it.
const config: NextConfig =
  process.env.STATIC_EXPORT === "1"
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {};

export default config;
