import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  serverExternalPackages: ["sharp"],
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "asnajoyeria.com" }, { protocol: "https", hostname: "www.asnajoyeria.com" }],
  },
};
export default nextConfig;
