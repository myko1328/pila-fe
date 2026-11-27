import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const globalStyles = readFileSync(resolve(process.cwd(), "src/app/globals.css"), "utf8");
const demoStyles = readFileSync(resolve(process.cwd(), "src/app/demo/demo.module.css"), "utf8");

describe("Pila responsive application frame", () => {
  it.each([
    ["--pila-frame-max-width", "61.25rem"],
    ["--pila-frame-gap", "1rem"],
    ["--pila-page-gutter", "1rem"],
    ["--pila-page-padding-top", "1.125rem"],
    ["--pila-page-padding-bottom", "3rem"],
  ])("exposes layout token %s", (token, value) => {
    expect(globalStyles).toContain(`${token}: ${value};`);
  });

  it("honors device safe areas on every page edge", () => {
    for (const edge of ["top", "right", "bottom", "left"]) {
      expect(demoStyles).toContain(`env(safe-area-inset-${edge}, 0px)`);
    }
  });

  it("uses the reference flex stack and prevents child overflow", () => {
    expect(demoStyles).toContain("max-width: var(--pila-frame-max-width);");
    expect(demoStyles).toContain("flex-direction: column;");
    expect(demoStyles).toContain("gap: var(--pila-frame-gap);");
    expect(demoStyles).toContain(".frame > *");
    expect(demoStyles).toContain("min-width: 0;");
  });
});
