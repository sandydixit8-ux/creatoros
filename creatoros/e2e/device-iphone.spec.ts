import { test, devices } from "@playwright/test";
import { assertDeviceLayout } from "./mobile-helpers";

// WebKit is the engine iOS Safari uses; Chromium cannot run on iOS. The browser
// must be chosen at file level because it forces a separate worker.
const { defaultBrowserType: _defaultBrowserType, ...iphone13 } = devices["iPhone 13"];
test.use({ ...iphone13, browserName: "webkit" });

test("iPhone 13 (WebKit): public pages, creator checkout and consent", async ({ page }) => {
  await assertDeviceLayout(page, "iPhone 13 (WebKit)", {
    userAgent: "iPhone",
    expectTouch: false,
    expectedWidth: 390,
  });
});
