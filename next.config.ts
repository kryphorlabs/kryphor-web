import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Maru tiene su propia casa en /maru; la dirección vieja (y la de Google Play) lleva allá.
  async redirects() {
    return [{ source: "/apps/maru", destination: "/maru", permanent: true }];
  },
};

export default nextConfig;
