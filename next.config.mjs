/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },

  async rewrites() {
    const serverURL = process.env.NEXT_PUBLIC_SERVER_URL?.replace(
      /\/+$/,
      ""
    );

    if (!serverURL) {
      throw new Error("NEXT_PUBLIC_SERVER_URL is missing.");
    }

    return [
      {
        source: "/api/auth/:path*",
        destination: `${serverURL}/api/auth/:path*`,
      },
    ];
  },
};

export default nextConfig;