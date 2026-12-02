import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Статичний експорт потрібен для Capacitor/Android WebView.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
