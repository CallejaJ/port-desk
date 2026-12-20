/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: the app runs entirely in the browser, so it can be served
  // from any static host (Vercel, a local folder, an intranet server).
  output: "export",
  images: { unoptimized: true },
  // Lets `npm run dev` work when opened from another device on the local
  // network (http://192.168.x.x:3000); Next blocks dev assets from other
  // origins otherwise and the page never hydrates.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
};

module.exports = nextConfig;
