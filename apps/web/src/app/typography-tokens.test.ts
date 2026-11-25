import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const globalStyles = readFileSync(resolve(process.cwd(), "src/app/globals.css"), "utf8");
const rootLayout = readFileSync(resolve(process.cwd(), "src/app/layout.tsx"), "utf8");

describe("Pila typography tokens", () => {
  it("loads the reference body and display families through Next.js", () => {
    expect(rootLayout).toContain("Atkinson_Hyperlegible");
    expect(rootLayout).toContain("Big_Shoulders");
    expect(rootLayout).toContain("--font-atkinson-hyperlegible");
    expect(rootLayout).toContain("--font-big-shoulders-display");
  });

  it.each([
    ["--pila-type-body-size", "1rem"],
    ["--pila-type-logo-size", "2.6rem"],
    ["--pila-type-section-size", "1.35rem"],
    ["--pila-type-card-title-size", "1.55rem"],
    ["--pila-type-stat-size", "1.6rem"],
    ["--pila-type-helper-size", "0.85rem"],
    ["--pila-type-label-size", "0.68rem"],
  ])("exposes semantic token %s", (token, value) => {
    expect(globalStyles).toContain(`${token}: ${value};`);
  });

  it("preserves the reference hierarchy details", () => {
    expect(globalStyles).toContain("letter-spacing: 0.03em;");
    expect(globalStyles).toContain("letter-spacing: 0.08em;");
    expect(globalStyles).toContain("font-variant-numeric: tabular-nums;");
  });
});
