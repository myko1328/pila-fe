import { describe, expect, it } from "vitest";

import { parseApiEnvironment, resolvePort } from "#api/config/environment.js";

describe("API environment configuration", () => {
  it("provides zero-config local defaults", () => {
    expect(parseApiEnvironment({})).toEqual({
      host: "0.0.0.0",
      nodeEnv: "development",
      port: 4000,
    });
  });

  it("parses valid application settings", () => {
    expect(
      parseApiEnvironment({
        API_HOST: "127.0.0.1",
        NODE_ENV: "production",
        PORT: "8080",
      }),
    ).toEqual({
      host: "127.0.0.1",
      nodeEnv: "production",
      port: 8080,
    });
  });

  it("reports every malformed setting before startup", () => {
    expect(() =>
      parseApiEnvironment({
        API_HOST: " ",
        NODE_ENV: "preview",
        PORT: "70000",
      }),
    ).toThrow(/API_HOST[\s\S]*NODE_ENV[\s\S]*PORT/);
  });

  it("rejects invalid port values", () => {
    expect(() => resolvePort("not-a-port")).toThrow(/PORT must be an integer/);
    expect(() => resolvePort("70000")).toThrow(/PORT must be an integer/);
  });
});
