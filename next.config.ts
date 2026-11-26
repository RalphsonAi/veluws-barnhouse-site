import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // A stray package-lock.json at ~/package-lock.json (unrelated to this
  // project) was making Next.js infer the workspace root as the whole home
  // directory. Pin it explicitly to this project.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
