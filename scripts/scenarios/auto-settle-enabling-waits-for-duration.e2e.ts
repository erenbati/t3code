import { expect } from "e2e";

import { test, WEB } from "./t3.ts";

test(
  "Enabling auto-settle waits for the chosen inactivity period",
  WEB,
  async ({ t3, app, screen, browser }) => {
    await t3.project("demo");
    await t3.open("/settings/threads");
    const toggle = screen.getByRole("switch", "Auto-settle inactive threads");
    await toggle.waitFor();
    if ((await toggle.getAttribute("aria-checked")) === "true") {
      await toggle.tap();
      await expect.poll(() => toggle.getAttribute("aria-checked")).toBe("false");
    }

    await toggle.tap();
    await app.screenshot("auto-settle-enable");
    expect(await browser.evaluate(() => !!document.querySelector('[role="alertdialog"]'))).toBe(
      true,
    );
    await screen.getByRole("alertdialog").getByRole("button", "Cancel", { exact: true }).tap();
    await expect.poll(() => toggle.getAttribute("aria-checked")).toBe("false");
    await toggle.tap();

    const dialog = screen.getByRole("alertdialog");
    await dialog.getByRole("spinbutton", "Days of inactivity before auto-settle").fill("30");
    await dialog.getByRole("button", "Apply", { exact: true }).tap();
    await expect.poll(() => toggle.getAttribute("aria-checked")).toBe("true");
    await expect(
      screen.getByRole("spinbutton", "Days of inactivity before auto-settle"),
    ).toHaveValue("30");
  },
);
