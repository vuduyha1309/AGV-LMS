const { withBlitz } = require("@blitzjs/next")

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  images: {
    domains: ["picsum.photos", "localhost:9000"],
  },
  blitz: {
    resolverPath: "root",
  },
}

module.exports = withBlitz(nextConfig)
