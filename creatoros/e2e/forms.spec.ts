import { test, expect } from "@playwright/test";
import { login } from "./helpers";

// These cover behaviour rather than layout: what a member sees when a write
// fails, whether their input survives, and whether an admin control tells the
// truth when the server rejects a change.
test.describe("form behaviour", () => {
  test("community create failure keeps the name and can be retried", async ({ page }) => {
    await login(page);
    await page.goto("/app/community");

    const name = `Retry ${Date.now()}`;
    await page.getByLabel("Community name").fill(name);

    await page.route("**/api/community", async (route) => {
      if (route.request().method() !== "POST") return route.continue();
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ ok: false, error: { message: "Server said no" } }),
      });
    });

    await page.getByRole("button", { name: "Create community" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "Server said no" })).toBeVisible();
    await expect(page.getByLabel("Community name")).toHaveValue(name);

    await page.unroute("**/api/community");
    await page.getByRole("button", { name: "Create community" }).click();
    await expect(page).toHaveURL(/\/app\/community\/com_/);
  });

  test("failed community post keeps the draft", async ({ page }) => {
    await login(page);
    await page.goto("/app/community");

    await page.getByLabel("Community name").fill(`Draft ${Date.now()}`);
    await page.getByRole("button", { name: "Create community" }).click();
    await expect(page).toHaveURL(/\/app\/community\/com_/);

    await page.route("**/api/community/*/posts", async (route) => {
      if (route.request().method() !== "POST") return route.continue();
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ ok: false, error: { message: "Post rejected" } }),
      });
    });

    await page.getByLabel("Write a post").fill("Keep this draft");
    await page.getByRole("button", { name: "Post" }).click();

    await expect(page.getByRole("alert").filter({ hasText: "Post rejected" })).toBeVisible();
    await expect(page.getByLabel("Write a post")).toHaveValue("Keep this draft");
  });

  test("admin feature flag rolls back when the server rejects it", async ({ page }) => {
    await login(page);
    await page.goto("/app/admin");

    const flag = page.getByRole("switch").first();
    await expect(flag).toBeVisible();
    const before = await flag.getAttribute("aria-checked");

    await page.route("**/api/admin/flags", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ ok: false, error: { message: "Flag service down" } }),
      });
    });

    await flag.click();
    await expect(page.getByRole("alert").filter({ hasText: "Flag service down" })).toBeVisible();
    await expect(flag).toHaveAttribute("aria-checked", before ?? "true");
  });

  test("a pending ticket stays in the admin panel; a resolved one leaves", async ({ page }) => {
    await login(page);
    const subject = `E2E ticket ${Date.now()}`;

    await page.goto("/app/settings");
    await page.getByLabel("Subject").fill(subject);
    await page.getByLabel("Message").fill("Need help with this test.");
    await page.getByRole("button", { name: "Submit ticket" }).click();
    await expect(page.getByText("Ticket submitted — we", { exact: false })).toBeVisible();

    await page.goto("/app/admin");
    await expect(page.getByText(subject)).toBeVisible();

    const status = page.getByLabel(`Status for ${subject}`);
    await status.selectOption("pending");
    await expect(status).toHaveValue("pending");
    await expect(page.getByText(subject)).toBeVisible();

    await status.selectOption("resolved");
    await expect(page.getByText(subject)).toHaveCount(0);
  });
});
