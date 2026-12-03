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
  experimental: {
    // Hostinger's build sandbox refuses the loopback TCP connections Turbopack's default
    // child processes use for PostCSS ("Node.js worker processes could not connect to
    // Turbopack"). Worker threads need no socket. On Node 24.13.1+ Next.js falls back to
    // child processes; if Hostinger moves to that, build with `next build --webpack`.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
