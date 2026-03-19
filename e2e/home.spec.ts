import { expect, test } from "@playwright/test";

test("renders the initial platform message", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: /training planner empieza con una base moderna/i,
    }),
  ).toBeVisible();
});
