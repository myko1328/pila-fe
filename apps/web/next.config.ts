import type { NextConfig } from "next";

import { validateWebEnvironment } from "./src/config/environment.schema";

validateWebEnvironment(process.env);

const nextConfig: NextConfig = {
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
