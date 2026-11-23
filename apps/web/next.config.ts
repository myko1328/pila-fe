import type { NextConfig } from "next";

import { createApiRewrite } from "./src/config/api-rewrite";
import { validateWebEnvironment } from "./src/config/environment.schema";

const webEnvironment = validateWebEnvironment(process.env);

const nextConfig: NextConfig = {
  async rewrites() {
    return [createApiRewrite(webEnvironment.server.apiBaseUrl)];
  },
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
