import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Phone and other devices on the local network. The LAN address changes
  // between subnets, so allow the private 192.168.x.x range in development.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
