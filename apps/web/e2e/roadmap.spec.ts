import { expect, test } from "@playwright/test";

test("visitors can open the roadmap from the landing page", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Find a service. Check the line. Take a number.",
    }),
  ).toBeVisible();

  await page.getByRole("link", { name: "Follow the build" }).click();

  await expect(page).toHaveURL(/\/roadmap$/);
  await expect(page.getByRole("heading", { level: 1, name: "Product roadmap" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Sprint 2 of 19" })).toBeVisible();
  await expect(page.getByText("UI-001", { exact: true })).toBeVisible();
  await expect(page.getByText("UI-002", { exact: true })).toBeVisible();
  await expect(page.getByText("UI-003", { exact: true })).toBeVisible();
});

test("visitors can open the local proof-of-concept demo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Open local demo" }).click();

  await expect(page).toHaveURL(/\/demo$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "The Pila demo starts here." }),
  ).toBeVisible();
  await expect(page.getByText("Primary cyan")).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Sample Gupitan Express" }),
  ).toBeVisible();
  await expect(page.getByText("Est. wait", { exact: true })).toBeVisible();
});

test("the proof-of-concept hierarchy remains exact on mobile and desktop", async ({ page }) => {
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/demo");

    const hierarchy = await page.evaluate(() => {
      const style = (selector: string) => {
        const element = document.querySelector(selector);
        if (!(element instanceof HTMLElement)) {
          throw new Error(`Missing typography specimen: ${selector}`);
        }

        const computed = getComputedStyle(element);
        return {
          family: computed.fontFamily,
          size: computed.fontSize,
          weight: computed.fontWeight,
        };
      };

      return {
        body: style("body"),
        logo: style(".pila-type-logo"),
        section: style(".pila-type-section"),
        cardTitle: style(".pila-type-card-title"),
        stat: style(".pila-type-stat"),
      };
    });

    expect(hierarchy.body.family).toContain("Atkinson Hyperlegible");
    expect(hierarchy.body.size).toBe("16px");
    expect(hierarchy.logo).toMatchObject({ size: "41.6px", weight: "900" });
    expect(hierarchy.logo.family).toContain("Big Shoulders");
    expect(hierarchy.section).toMatchObject({ size: "21.6px", weight: "700" });
    expect(hierarchy.cardTitle).toMatchObject({ size: "24.8px", weight: "900" });
    expect(hierarchy.stat).toMatchObject({ size: "25.6px", weight: "900" });
  }
});

test("application route areas use the shared root shell", async ({ page }) => {
  const areas = [
    { heading: "Customer queue", path: "/customer" },
    { heading: "Merchant workspace", path: "/merchant" },
    { heading: "Administration", path: "/admin" },
  ];

  for (const area of areas) {
    await page.goto(area.path);

    await expect(page.locator("#pila-app-shell")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1, name: area.heading })).toBeVisible();
  }
});

test("the frontend API boundary forwards health requests to Express", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.ok()).toBe(true);
  expect(await response.json()).toMatchObject({
    service: "pila-api",
    status: "ok",
  });
});
