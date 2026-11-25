import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const themeSource = readFileSync(resolve(process.cwd(), "src/app/globals.css"), "utf8");

const lightTheme = {
  "--pila-color-background": "#ecefed",
  "--pila-color-surface": "#ffffff",
  "--pila-color-surface-soft": "#e2e8e5",
  "--pila-color-border": "#d2dad6",
  "--pila-color-text": "#13201d",
  "--pila-color-text-muted": "#51615c",
  "--pila-color-accent": "#0b6477",
  "--pila-color-on-accent": "#ffffff",
  "--pila-color-success": "#117a56",
  "--pila-color-on-success": "#ffffff",
  "--pila-color-warning": "#9a5b00",
  "--pila-color-danger": "#b3261e",
} as const;

const darkTheme = {
  "--pila-color-background": "#0d1614",
  "--pila-color-surface": "#15211e",
  "--pila-color-surface-soft": "#1d2b27",
  "--pila-color-border": "#26342f",
  "--pila-color-text": "#e6eeeb",
  "--pila-color-text-muted": "#9bada7",
  "--pila-color-accent": "#5cc6db",
  "--pila-color-on-accent": "#06222a",
  "--pila-color-success": "#3dcb95",
  "--pila-color-on-success": "#04281b",
  "--pila-color-warning": "#e8a93c",
  "--pila-color-danger": "#ff8a80",
} as const;

describe("Pila theme tokens", () => {
  it.each(Object.entries(lightTheme))("exposes light token %s", (token, value) => {
    expect(themeSource).toContain(`${token}: ${value};`);
  });

  it.each(Object.entries(darkTheme))("exposes dark token %s", (token, value) => {
    expect(themeSource).toContain(`${token}: ${value};`);
  });

  it("preserves exact ticket and disabled-control values", () => {
    expect(themeSource).toContain("--pila-color-ticket: #f2c230;");
    expect(themeSource).toContain("--pila-color-on-ticket: #1b1608;");
    expect(themeSource).toContain("--pila-opacity-disabled: 0.45;");
    expect(themeSource).toContain('[aria-disabled="true"]');
    expect(themeSource).toContain("opacity: var(--pila-opacity-disabled);");
  });
});
