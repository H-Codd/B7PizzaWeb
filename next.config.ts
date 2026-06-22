import type { NextConfig } from "next";
import type { RemotePattern } from "next/dist/shared/lib/image-config";

const baseUrl = new URL(process.env.NEXT_PUBLIC_BASE_URL!);

const remotePattern: RemotePattern = {
  protocol: baseUrl.protocol.replace(":", "") as "http" | "https",
  hostname: baseUrl.hostname,
  port: baseUrl.port || undefined,
  pathname: "/**",
};

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [remotePattern],
  },
};

export default nextConfig;
