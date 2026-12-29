import type { NextConfig } from "next";

// `STATIC_EXPORT=1 npm run build` writes a plain HTML copy to /out. Vercel does not need it.
const config: NextConfig = {
  // No Next.js badge in the corner while working locally. Visitors never see it either way.
  devIndicators: false,
  ...(process.env.STATIC_EXPORT === "1"
    ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
    : {
        images: {
          // Files in these folders carry the time they were saved (?v=), so a replaced photo shows at once.
          localPatterns: [{ pathname: "/company-logos/**" }, { pathname: "/my-photos/**" }, { pathname: "/playground/**" }, { pathname: "/projects/**" }, { pathname: "/**", search: "" }],
        },
      }),
};

export default config;
