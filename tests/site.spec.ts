import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { journal, projects } from "../src/content/site";

const widths = [375, 768, 1024, 1280, 1440, 1920];
const routes = [
  "/",
  ...projects.map((p) => `/work/${p.slug}/`),
  ...journal.posts.map((p) => `/journal/${p.slug}/`),
  "/this-page-does-not-exist/",
];

for (const route of routes) {
  for (const width of widths) {
    test(`${route} @ ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      await expect(page.locator("h1")).toHaveCount(1);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, "horizontal scroll").toBe(false);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
      if (width === 375 || width === 1440) {
        // scroll through so lazy images load before the full-page capture
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
          window.scrollTo(0, 0);
        });
        await page.waitForLoadState("networkidle");
        await page.screenshot({ path: `test-results/shots/${route.replace(/\W+/g, "_") || "home"}-${width}.png`, fullPage: true });
      }
    });
  }
}

test("landscape phone shows a CTA", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: /see my work|say hello/i }).first()).toBeVisible();
});

test("mobile menu is a modal dialog that closes on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "Close", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("contact form validates inline", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please add your name.")).toBeVisible();
  await expect(page.getByLabel("Name")).toBeFocused();
});

test("lens lightbox opens, steps and closes", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: /Open photo: Venice/ }).click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer).toBeVisible();
  await expect(viewer.getByText("Venice, Italy")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(viewer.getByText("Above the clouds, China")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
});

test("our projects slideshow steps through photos", async ({ page }) => {
  await page.goto("/");
  const carousel = page.getByRole("group", { name: "Smart plug photos" });
  await expect(carousel.getByText("1 / 6")).toBeVisible();
  await carousel.getByRole("button", { name: "Next photo" }).click();
  await expect(carousel.getByText("2 / 6")).toBeVisible();
});

test("language switch shows BM and Chinese, and remembers the choice", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Hey, I'm Ming Hui").first()).toBeVisible();
  await page.getByRole("button", { name: "Bahasa Melayu" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ms");
  await expect(page.getByRole("link", { name: "Lihat hasil kerja saya" })).toBeVisible();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-lang", "ms");
  await page.getByRole("button", { name: "中文" }).click();
  await expect(page.getByRole("link", { name: "查看我的作品" })).toBeVisible();
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByRole("link", { name: "See my work" })).toBeVisible();
});

test("music button toggles", async ({ page }) => {
  await page.goto("/");
  const btn = page.getByRole("button", { name: "Background music" });
  // on by default; pressing turns it off (if the browser had not allowed audio yet, the first press starts it)
  await expect(btn).toHaveAttribute("aria-pressed", "true");
  await btn.click();
  if ((await btn.getAttribute("aria-pressed")) === "true") await btn.click();
  await expect(btn).toHaveAttribute("aria-pressed", "false");
  await page.reload();
  await expect(page.getByRole("button", { name: "Background music" })).toHaveAttribute("aria-pressed", "false");
});

test("mouse wheel scrolls the page and back-to-top returns", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.mouse.move(640, 400);
  for (let i = 0; i < 8; i++) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(40);
  }
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(1000);
  await page.evaluate(() => scrollTo(0, 4000));
  await page.waitForTimeout(500);
  await page.locator('[aria-label="Back to top"]').click();
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBeLessThan(5);
});
