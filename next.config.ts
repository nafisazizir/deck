import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Amp orb portals proxy the dev server from their own domain; without this
  // Next blocks its dev assets there and the page never hydrates.
  allowedDevOrigins: ["*.onamp.dev"],
}

export default nextConfig
