import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows you to view the site on other devices on your Wi-Fi
  serverExternalPackages: [],
  images: {
    remotePatterns: [],
  },
};

// Handle the dev origins if needed
if (process.env.NODE_ENV === 'development') {
  (nextConfig as any).experimental = {
    ...((nextConfig as any).experimental || {}),
    allowedOrigins: ['10.5.0.2', 'localhost:3000']
  }
}

export default nextConfig;