import { test, devices } from "@playwright/test";
import { assertDeviceLayout } from "./mobile-helpers";

const { defaultBrowserType: _defaultBrowserType, ...pixel5 } = devices["Pixel 5"];
test.use(pixel5);

test("Pixel 5 (Chromium): public pages, creator checkout and consent", async ({ page }) => {
  await assertDeviceLayout(page, "Pixel 5 (Chromium)", {
    userAgent: "Pixel 5",
    expectTouch: true,
    expectedWidth: 393,
  });
});
