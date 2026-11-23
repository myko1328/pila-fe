import { describe, expect, it } from "vitest";

import { createApiRewrite } from "./api-rewrite";

describe("createApiRewrite", () => {
  it("forwards the complete API path to Express", () => {
    expect(createApiRewrite("http://localhost:4000")).toEqual({
      source: "/api/:path*",
      destination: "http://localhost:4000/:path*",
    });
  });

  it("does not create a double slash when the API base URL has a trailing slash", () => {
    expect(createApiRewrite("https://api.pila.example/").destination).toBe(
      "https://api.pila.example/:path*",
    );
  });
});
