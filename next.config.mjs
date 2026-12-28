// Let the Next.js preset manage Vercel builds. Only the optional
// "npm run build:static" script exports files for static hosting.
const staticExport = process.env.npm_lifecycle_event === "build:static";

/** @type {import("next").NextConfig} */
const nextConfig = {
  ...(staticExport ? { output: "export" } : {}),
  devIndicators: false,
  images: { unoptimized: true },
};

export default nextConfig;
