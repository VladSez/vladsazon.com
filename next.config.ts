import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["monotone-rotunda-parish.ngrok-free.dev"],
  images: {
    // Resize remote images on ImageKit's CDN rather than the Next.js server.
    loader: "custom",
    loaderFile: "./lib/imagekit-loader.ts",
  },
  async redirects() {
    return [
      {
        source: "/cv.pdf",
        destination: "/vlad-sazon-cv.pdf",
        permanent: true,
      },
      {
        source: "/cv",
        destination: "/vlad-sazon-cv.pdf",
        permanent: true,
      },
      {
        source: "/linkedin",
        destination: "https://dub.sh/vladsazon-linkedin",
        permanent: true,
      },
      {
        source: "/github",
        destination: "https://git.new/vldzn",
        permanent: true,
      },
      {
        source: "/x",
        destination: "https://dub.sh/vldszn-x.com",
        permanent: true,
      },
      {
        source: "/invoice",
        destination: "https://dub.sh/invoice-stripe",
        permanent: true,
      },
      {
        source: "/role-fit",
        destination: "https://dub.sh/role-fit",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
