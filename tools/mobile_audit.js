// Mobile audit: full-page screenshots + automatic checks for overflow, tiny text and small tap targets.
// usage: node tools/mobile_audit.js <outDir>
const { chromium } = require("C:/Users/initi/node_modules/playwright");
const path = require("path");
const fs = require("fs");
const SITE = path.join(__dirname, "..", "site").replace(/\\/g, "/") + "/";
const OUT = process.argv[2] || path.join(__dirname, "..", "reference", "mobile-audit");
fs.mkdirSync(OUT, { recursive: true });

const pages = [
  ["home", "index.html"], ["shop", "shop.html?cat=prints"], ["product", "product.html?p=peacock-magnolia"],
  ["journal", "journal.html"], ["about", "about.html"], ["contact", "contact.html"],
];
const devices = [["390", 390, 844], ["360", 360, 740], ["768", 768, 1024]];

(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const [dev, w, h] of devices) {
    for (const [name, url] of pages) {
      if (dev === "768" && !["home", "shop", "product"].includes(name)) continue;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: dev !== "768", hasTouch: true, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const errs = [];
      page.on("pageerror", e => errs.push(e.message));
      await page.goto("file:///" + SITE + url, { waitUntil: "load" });
      await page.addStyleTag({ content: ".cookie-bar{display:none!important}" });
      // scroll through so reveal-on-scroll content is shown
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += Math.round(h * 0.7)) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(120); }
      await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(900);
      const checks = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const visible = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.05; };
        const inMenu = e => e.closest(".main-nav, .search-overlay, .cookie-bar, .carousel .track, .colourways .track, .slides");
        const label = e => (e.tagName.toLowerCase() + (e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).join(".") : "") + " “" + (e.textContent || e.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 40) + "”");
        const overflow = [...document.querySelectorAll("body *")].filter(e => !inMenu(e) && visible(e)).filter(e => { const r = e.getBoundingClientRect(); return r.right > vw + 1 || r.left < -1; })
          .filter(e => !e.closest(".video-hold") && !["IMG", "VIDEO"].includes(e.tagName) || e.closest(".section-room, .wide-img, .text-image")).slice(0, 12).map(e => label(e) + ` [${Math.round(e.getBoundingClientRect().left)}→${Math.round(e.getBoundingClientRect().right)}]`);
        const tiny = [...document.querySelectorAll("body *")].filter(e => !inMenu(e) && visible(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
          .filter(e => parseFloat(getComputedStyle(e).fontSize) < 11).slice(0, 12).map(e => label(e) + " " + getComputedStyle(e).fontSize);
        const taps = [...document.querySelectorAll("a, button, input, select, textarea")].filter(e => !inMenu(e) && visible(e))
          .filter(e => { const r = e.getBoundingClientRect(); return (r.height < 32 || r.width < 32) && !e.closest("p, .footer-links, .breadcrumb, .journal-item"); })
          .slice(0, 20).map(e => { const r = e.getBoundingClientRect(); return label(e) + ` ${Math.round(r.width)}×${Math.round(r.height)}`; });
        return { scrollW: document.documentElement.scrollWidth, vw, overflow, tiny, taps, height: document.documentElement.scrollHeight };
      });
      await page.screenshot({ path: path.join(OUT, `${dev}-${name}-full.jpg`), fullPage: true, type: "jpeg", quality: 55 });
      // interactive states
      if (name === "home" && dev !== "768") {
        await page.click(".open-menu"); await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(OUT, `${dev}-menu.jpg`), type: "jpeg", quality: 60 });
        await page.click('.main-menu a[data-sub="products"]'); await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(OUT, `${dev}-menu-products.jpg`), type: "jpeg", quality: 60 });
        await page.click('.sblock.opened .back-link'); await page.waitForTimeout(400);
        await page.click(".open-menu"); await page.waitForTimeout(400);
        await page.click(".search-btn"); await page.waitForTimeout(500);
        await page.keyboard.type("pea"); await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(OUT, `${dev}-search.jpg`), type: "jpeg", quality: 60 });
      }
      if (name === "shop" && dev !== "768") {
        await page.click(".filters-toggle"); await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(OUT, `${dev}-shop-filters.jpg`), type: "jpeg", quality: 60 });
      }
      report.push({ dev, name, ...checks, errs });
      await ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 1));
  for (const r of report) {
    console.log(`\n== ${r.dev}px ${r.name}  scrollWidth ${r.scrollW}/${r.vw}  height ${r.height}${r.errs.length ? "  ERR " + r.errs.join(";") : ""}`);
    if (r.overflow.length) console.log("  overflow:", r.overflow.join(" | "));
    if (r.tiny.length) console.log("  tiny text:", r.tiny.join(" | "));
    if (r.taps.length) console.log("  small taps:", r.taps.join(" | "));
  }
})();
