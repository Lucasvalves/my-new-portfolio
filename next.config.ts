import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Next only honours qualities listed here; 95 is used by the profile photo.
    qualities: [75, 95]
  }
}

export default nextConfig
