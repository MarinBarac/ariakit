import { withFramework } from "#app/test-utils/preview.ts";

withFramework(import.meta.dirname, async ({ test }) => {
  // Firefox makes a viewport that scrolls a tab stop even when it holds
  // focusable items, and a tab list with focus takes every tab out of the Tab
  // order, so Tab would skip them.
  test("moves focus from the page to the selected tab", async ({ q, page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    const list = q.tablist("Documentation");
    await test.expect
      .poll(() => list.evaluate((node) => node.scrollWidth > node.clientWidth))
      .toBe(true);
    await page.mouse.click(1, 1);
    await page.keyboard.press("Tab");
    await test.expect(q.tab("Overview")).toBeFocused();
  });

  test("keeps focus off the strip after a click on its empty space", async ({
    q,
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    const list = q.tablist("Documentation");
    await test.expect
      .poll(() => list.evaluate((node) => node.scrollWidth > node.clientWidth))
      .toBe(true);
    // Below the tabs, the strip has space that no tab covers.
    const box = await list.boundingBox();
    const tabBox = await q.tab("Overview").boundingBox();
    if (!box || !tabBox) throw new Error("The strip has no box");
    await page.mouse.click(tabBox.x + 1, box.y + box.height - 1);
    await test.expect(list).not.toBeFocused();
    await page.mouse.click(1, 1);
    await page.keyboard.press("Tab");
    await test.expect(q.tab("Overview")).toBeFocused();
  });
});
