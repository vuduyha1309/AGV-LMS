const { withBlitz } = require("@blitzjs/next")

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  images: {
    domains: ["picsum.photos", "localhost:9000", "api.dicebear.com"],
  },
  blitz: {
    resolverPath: "root",
  },
}

module.exports = withBlitz(nextConfig)
