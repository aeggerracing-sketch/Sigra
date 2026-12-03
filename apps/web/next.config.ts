import path from "node:path";
import type { NextConfig } from "next";

// Runs on a Hostinger Node.js web app with plain `next build` and `next start`.
// Use no host-only APIs here (docs/BRIEF.md section 5).
//
// The repository root has its own package.json and lockfile (the Supabase CLI), so
// pin the app root here; otherwise Next.js guesses the repository root.
const appRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: appRoot },
  outputFileTracingRoot: appRoot,
};

export default nextConfig;
