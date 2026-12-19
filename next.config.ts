import type { NextConfig } from "next";

const SOURCE = "https://www.fourleafwebsolutions.com";

// Only the homepage is cloned. Inner pages keep their local paths (so the curtain
// page-transition still plays on click) and redirect to the live site.
const OUT_OF_SCOPE = [
  "/services",
  "/portfolio",
  "/about",
  "/blog",
  "/contact",
  "/performance-marketing",
  "/local-seo",
  "/social-media",
  "/influencer-marketing",
  "/web-development",
  "/branding",
];

const nextConfig: NextConfig = {
  output: "standalone",
  // GSAP effects here mutate the DOM imperatively (line splitting, odometers, one-shot intro
  // callbacks); StrictMode's dev-only double mount desyncs them, so dev would differ from prod.
  reactStrictMode: false,
  async redirects() {
    return OUT_OF_SCOPE.flatMap((p) => [
      { source: p, destination: SOURCE + p, permanent: false },
      { source: `${p}/:path*`, destination: `${SOURCE}${p}/:path*`, permanent: false },
    ]);
  },
};

export default nextConfig;
