// Render the local Amaltas site and save screenshots for review.
const { chromium } = require("C:/Users/initi/node_modules/playwright");
const path = require("path");
const SITE = path.join(__dirname, "..", "site").replace(/\\/g, "/") + "/";
const OUT = process.argv[2] || path.join(__dirname, "..", "reference", "amaltas-preview");
const only = process.argv[3];

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const shots = [
    ["home", "index.html", { w: 1440, h: 900 }, [0, 900, 1800, 2700, 3600, 4500, 5400, 6300, 7200, 8100, 9000, 9900, 10800, 11700, 12600]],
    ["shop", "shop.html?cat=prints", { w: 1440, h: 900 }, [0, 600]],
    ["product", "product.html?p=peacock-magnolia", { w: 1440, h: 900 }, [0, 400, 1300, 2100]],
    ["about", "about.html", { w: 1440, h: 900 }, [0, 900, 1800]],
    ["contact", "contact.html", { w: 1440, h: 900 }, [0, 800]],
    ["journal", "journal.html", { w: 1440, h: 900 }, [0]],
    ["m-home", "index.html", { w: 390, h: 844, mobile: true }, [0, 844, 1688]],
    ["m-product", "product.html?p=blue-pavilion", { w: 390, h: 844, mobile: true }, [0, 700]],
  ];
  for (const [name, url, vp, ys] of shots) {
    if (only && !name.includes(only)) continue;
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1, isMobile: !!vp.mobile, hasTouch: !!vp.mobile });
    const page = await ctx.newPage();
    page.on("console", m => { if (m.type() === "error") errors.push(`${name}: ${m.text()}`); });
    page.on("pageerror", e => errors.push(`${name}: PAGEERROR ${e.message}`));
    page.on("requestfailed", r => { if (!/fonts\.g/.test(r.url())) errors.push(`${name}: FAILED ${r.url()}`); });
    await page.goto("file:///" + SITE + url, { waitUntil: "load" });
    await page.addStyleTag({ content: ".cookie-bar{display:none!important}" });
    await page.waitForTimeout(1200);
    for (const y of ys) {
      await page.evaluate(y => window.scrollTo(0, y), y);
      await page.waitForTimeout(1300);
      await page.screenshot({ path: path.join(OUT, `${name}-${String(y).padStart(5, "0")}.jpg`), type: "jpeg", quality: 60 });
    }
    if (name === "home") {
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(400);
      await page.click(".open-menu"); await page.waitForTimeout(500);
      await page.hover('.main-menu a[data-sub="products"]'); await page.waitForTimeout(700);
      await page.hover(".submenu-wrapper.show .submain-menu li:nth-child(2) a"); await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(OUT, "menu-products.jpg"), type: "jpeg", quality: 60 });
      await page.click(".submenu-wrapper.show .open-filters"); await page.waitForTimeout(700);
      await page.hover('.fiter-menu a[data-group="1"]'); await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT, "menu-filters.jpg"), type: "jpeg", quality: 60 });
      await page.keyboard.press("Escape"); await page.waitForTimeout(400);
      await page.click(".search-btn"); await page.waitForTimeout(600);
      await page.keyboard.type("ro"); await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUT, "search.jpg"), type: "jpeg", quality: 60 });
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      console.log("home height", h);
    }
    if (name === "shop") {
      await page.hover(".product-item:nth-child(1) a.card"); await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(OUT, "shop-hover.jpg"), type: "jpeg", quality: 60 });
      await page.click(".filters-toggle"); await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(OUT, "shop-filters.jpg"), type: "jpeg", quality: 60 });
    }
    if (name === "m-home") {
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300);
      await page.click(".open-menu"); await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, "m-menu.jpg"), type: "jpeg", quality: 60 });
      await page.click('.main-menu a[data-sub="products"]'); await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT, "m-menu-sub.jpg"), type: "jpeg", quality: 60 });
    }
    await ctx.close();
  }
  await browser.close();
  console.log(errors.length ? errors.join("\n") : "no console errors");
})();
