import { describe, expect, it } from "vitest";

import {
  parseWebPublicEnvironment,
  parseWebServerEnvironment,
  validateWebEnvironment,
} from "./environment.schema";

describe("web environment configuration", () => {
  it("provides zero-config local defaults", () => {
    expect(validateWebEnvironment({})).toEqual({
      public: { appUrl: "http://localhost:3000" },
      server: { apiBaseUrl: "http://localhost:4000" },
    });
  });

  it("parses valid public and server-only URLs", () => {
    expect(
      validateWebEnvironment({
        API_BASE_URL: "https://api.pila.example",
        NEXT_PUBLIC_APP_URL: "https://pila.example",
      }),
    ).toEqual({
      public: { appUrl: "https://pila.example" },
      server: { apiBaseUrl: "https://api.pila.example" },
    });
  });

  it("keeps server-only values out of the public configuration", () => {
    const publicEnvironment = parseWebPublicEnvironment({
      API_BASE_URL: "https://secret-api.pila.example",
      NEXT_PUBLIC_APP_URL: "https://pila.example",
    });

    expect(publicEnvironment).toEqual({ appUrl: "https://pila.example" });
    expect(publicEnvironment).not.toHaveProperty("apiBaseUrl");
  });

  it("fails with the invalid public variable name", () => {
    expect(() => parseWebPublicEnvironment({ NEXT_PUBLIC_APP_URL: "pila.example" })).toThrow(
      /NEXT_PUBLIC_APP_URL must be an absolute HTTP or HTTPS URL/,
    );
  });

  it("fails with the invalid server variable name", () => {
    expect(() => parseWebServerEnvironment({ API_BASE_URL: "file:\/\/api" })).toThrow(
      /API_BASE_URL must be an absolute HTTP or HTTPS URL/,
    );
  });
});
