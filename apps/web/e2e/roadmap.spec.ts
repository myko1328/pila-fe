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
  await expect(page.getByText("UI-004", { exact: true })).toBeVisible();
  await expect(page.getByText("UI-005", { exact: true })).toBeVisible();
  await expect(page.getByText("UI-006", { exact: true })).toBeVisible();
});

test("visitors can open the local proof-of-concept demo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Open local demo" }).click();

  await expect(page).toHaveURL(/\/demo$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Dinhi magsugod ang Pila demo." }),
  ).toBeVisible();
  await expect(page.getByText("Pangunang cyan")).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Sample Gupitan Express" }),
  ).toBeVisible();
  await expect(page.getByText("Gibanabana nga hulat", { exact: true })).toBeVisible();

  const initialUrl = page.url();
  const english = page.getByRole("button", { name: "English" });
  const bisaya = page.getByRole("button", { name: "Bisaya" });
  await expect(bisaya).toHaveAttribute("aria-pressed", "true");
  await expect(english).toHaveAttribute("aria-pressed", "false");

  await english.click();

  await expect(english).toHaveAttribute("aria-pressed", "true");
  await expect(bisaya).toHaveAttribute("aria-pressed", "false");
  await expect(
    page.getByRole("heading", { level: 1, name: "The Pila demo starts here." }),
  ).toBeVisible();
  expect(page.url()).toBe(initialUrl);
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

test("the application frame matches mobile, tablet, and desktop proportions", async ({ page }) => {
  const viewports = [
    { expectedLeft: 16, expectedWidth: 328, width: 360 },
    { expectedLeft: 16, expectedWidth: 736, width: 768 },
    { expectedLeft: 150, expectedWidth: 980, width: 1280 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: 900 });
    await page.goto("/demo");

    const layout = await page.evaluate(() => {
      const pageElement = document.querySelector("main");
      const frame = document.querySelector('[data-testid="pila-demo-frame"]');
      if (!(pageElement instanceof HTMLElement) || !(frame instanceof HTMLElement)) {
        throw new Error("Missing responsive application frame");
      }

      const pageStyle = getComputedStyle(pageElement);
      const frameStyle = getComputedStyle(frame);
      const frameRect = frame.getBoundingClientRect();

      return {
        documentWidth: document.documentElement.scrollWidth,
        frameGap: frameStyle.gap,
        frameLeft: frameRect.left,
        frameWidth: frameRect.width,
        pagePaddingBottom: pageStyle.paddingBottom,
        pagePaddingLeft: pageStyle.paddingLeft,
        pagePaddingRight: pageStyle.paddingRight,
        pagePaddingTop: pageStyle.paddingTop,
        viewportWidth: window.innerWidth,
      };
    });

    expect(layout).toMatchObject({
      documentWidth: viewport.width,
      frameGap: "16px",
      frameLeft: viewport.expectedLeft,
      frameWidth: viewport.expectedWidth,
      pagePaddingBottom: "48px",
      pagePaddingLeft: "16px",
      pagePaddingRight: "16px",
      pagePaddingTop: "18px",
      viewportWidth: viewport.width,
    });
  }
});

test("the Pila header matches the reference and wraps on mobile", async ({ page }) => {
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/demo");

    const header = await page.evaluate(() => {
      const find = (testId: string) => {
        const element = document.querySelector(`[data-testid="${testId}"]`);
        if (!(element instanceof HTMLElement)) {
          throw new Error(`Missing header element: ${testId}`);
        }
        return element;
      };
      const read = (element: HTMLElement) => {
        const box = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          bottom: box.bottom,
          borderRadius: style.borderRadius,
          fontSize: style.fontSize,
          gap: style.gap,
          height: box.height,
          left: box.left,
          lineHeight: style.lineHeight,
          padding: style.padding,
          top: box.top,
          width: box.width,
        };
      };

      const brand = find("pila-demo-brand");
      const status = find("pila-demo-status");
      const logo = document.querySelector(".pila-type-logo");
      const dot = status.querySelector("[aria-hidden='true']");
      if (!(logo instanceof HTMLElement) || !(dot instanceof HTMLElement)) {
        throw new Error("Missing logo or demo-status indicator");
      }

      return {
        brand: read(brand),
        dot: read(dot),
        logo: read(logo),
        status: read(status),
      };
    });

    expect(header.logo).toMatchObject({ fontSize: "41.6px", lineHeight: "37.44px" });
    expect(header.status).toMatchObject({
      borderRadius: "8px",
      fontSize: "12.8px",
      gap: "7px",
      padding: "6px 10px",
    });
    expect(header.dot).toMatchObject({ height: 9, width: 9 });

    if (width === 360) {
      expect(header.status.top).toBeGreaterThan(header.brand.bottom);
      expect(header.status.left).toBe(16);
    } else {
      const referenceOffset = 4.328125;
      expect(Math.abs(header.brand.bottom - header.status.bottom - referenceOffset)).toBeLessThan(
        1,
      );
    }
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
