import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

import { sharedVitestTestConfig } from "../../packages/testing/vitest.shared.mjs";

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    ...sharedVitestTestConfig,
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
    coverage: {
      exclude: [".next/**", "e2e/**", "src/**/*.test.{ts,tsx}"],
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      reportsDirectory: "coverage",
    },
  },
});
