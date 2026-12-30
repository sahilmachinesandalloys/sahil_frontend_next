import type { NextConfig } from "next";
import redirects from "./src/data/redirects.json";

const nextConfig: NextConfig = {
  // sahilcnc.com URLs end with a slash, so keep the same shape for SEO.
  trailingSlash: true,
  // Series pages of the old site now have one page per model, so they lead to the family.
  redirects: async () => redirects,
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
