import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['geist'],
  serverExternalPackages: [],
  env: {
    NEXT_TELEMETRY_DISABLED: '1',
  },
  /* config options here */
};

export default nextConfig;
