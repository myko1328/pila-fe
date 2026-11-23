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
