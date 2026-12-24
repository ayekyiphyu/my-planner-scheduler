import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/my-planner-scheduler",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;