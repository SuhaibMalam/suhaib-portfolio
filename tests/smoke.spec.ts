import { expect, test } from "@playwright/test";

test("home renders with Notebook fonts, metadata and no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

  await page.goto("/");

  await expect(page).toHaveTitle("Suhaib Malam, Full-Stack JavaScript Developer");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /full-stack JavaScript/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  // The heading uses the serif token; next/font names the family "DM Serif Display".
  const h1Font = await page.getByRole("heading", { level: 1 }).evaluate((el) => getComputedStyle(el).fontFamily);
  expect(h1Font).toMatch(/DM Serif Display/i);

  // Paper background token applied to body.
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(246, 241, 228)");

  // No horizontal scroll at any viewport.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);

  expect(errors).toEqual([]);
});

test("nav links point at sections that exist", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  const links = page.getByRole("navigation", { name: "Main" }).getByRole("link");
  await expect(links).toHaveCount(4);
  for (const href of await links.evaluateAll((els) => els.map((a) => a.getAttribute("href")))) {
    await expect(page.locator(href!)).toHaveCount(1);
  }
});

test("mobile menu opens, closes on link click and on Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "menu button is mobile only");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Work" }).click();
  await expect(page.locator("#mobile-menu")).toHaveCount(0);
  await button.click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toHaveCount(0);
});

test("project screenshots load", async ({ page }) => {
  await page.goto("/");
  const imgs = page.locator("main img");
  await expect(imgs).toHaveCount(2);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveJSProperty("complete", true);
    expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
});
