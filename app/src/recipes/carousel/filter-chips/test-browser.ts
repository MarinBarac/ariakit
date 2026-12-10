import { withFramework } from "#app/test-utils/preview.ts";

withFramework(import.meta.dirname, async ({ test }) => {
  // Firefox makes a row that scrolls a tab stop even when it holds chips.
  test("moves focus from the page to the first chip", async ({ q, page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.mouse.click(1, 1);
    await page.keyboard.press("Tab");
    await test.expect(q.checkbox("Design")).toBeFocused();
  });
});
