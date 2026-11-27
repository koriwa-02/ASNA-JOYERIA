import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  trailingSlash: true,
  serverExternalPackages: ["sharp"],
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "asnajoyeria.com" }, { protocol: "https", hostname: "www.asnajoyeria.com" }],
  },
};
export default nextConfig;
