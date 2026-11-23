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
  await expect(page.getByText("FND-005", { exact: true })).toBeVisible();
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
