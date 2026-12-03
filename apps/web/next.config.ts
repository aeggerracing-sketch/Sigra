import type { NextConfig } from "next";

// Runs on a Hostinger Node.js web app with plain `next build` and `next start`.
// Use no host-only APIs here (docs/BRIEF.md section 5).
const nextConfig: NextConfig = {
  poweredByHeader: false,
};

export default nextConfig;
