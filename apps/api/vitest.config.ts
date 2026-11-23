import { defineConfig } from "vitest/config";

import { sharedVitestTestConfig } from "../../packages/testing/vitest.shared.mjs";

export default defineConfig({
  resolve: {
    conditions: ["development"],
  },
  test: {
    ...sharedVitestTestConfig,
    coverage: {
      exclude: ["dist/**", "src/**/*.test.ts"],
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      reportsDirectory: "coverage",
    },
  },
});
