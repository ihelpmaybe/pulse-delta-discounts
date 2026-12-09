import { createRequire } from "module";
import { createServer } from "http";
import { readFileSync, existsSync } from "fs";
import { join, extname, dirname } from "path";
import { fileURLToPath } from "url";

// Prefer sibling pulse-hex-daily Playwright install; else this package / agent-stack.
const require = createRequire(
  join(dirname(fileURLToPath(import.meta.url)), "../pulse-hex-daily/_vp-run/package.json")
);
const { chromium } = require("playwright");

const root = fileURLToPath(new URL(".", import.meta.url));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

const server = createServer((req, res) => {
  const rel = decodeURIComponent((req.url || "/").split("?")[0].replace(/^\//, "") || "index.html");
  const path = join(root, rel);
  if (!path.startsWith(root) || !existsSync(path)) {
    res.writeHead(404);
    res.end("missing");
    return;
  }
  res.writeHead(200, { "Content-Type": mime[extname(path)] || "application/octet-stream" });
  res.end(readFileSync(path));
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const url = `http://127.0.0.1:${port}/index.html`;

const slots = [
  ["phone-narrow", 360, 800],
  ["phone-tall", 390, 844],
  ["phone-wide", 430, 932],
  ["fold-cover", 280, 653],
  ["fold-inner", 717, 512],
  ["tablet", 768, 1024],
  ["tablet-land", 1024, 768],
];

const browser = await chromium.launch({ headless: true });
const fails = [];
for (const [name, w, h] of slots) {
  const page = await browser.newPage({
    viewport: { width: w, height: h },
    colorScheme: "dark",
  });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(400);
  const info = await page.evaluate(() => {
    const bg = getComputedStyle(document.documentElement).backgroundColor;
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const h1 = document.querySelector("h1")?.textContent || "";
    const btn = document.getElementById("btnRefresh");
    const rect = btn?.getBoundingClientRect();
    const cta =
      rect &&
      rect.bottom <= window.innerHeight + 8 &&
      rect.top >= -8 &&
      rect.width > 0;
    return {
      bg,
      bodyBg,
      h1,
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      ctaVisible: !!cta,
    };
  });
  const darkish = /rgb\(0,\s*0,\s*0\)|#000|rgba\(0,\s*0,\s*0/.test(info.bg + info.bodyBg);
  const overflow = info.scrollW > info.clientW + 2;
  const branded = /Δ Discounts|Delta/i.test(info.h1);
  const ok = darkish && !overflow && branded && info.ctaVisible;
  console.log(
    `${ok ? "OK" : "FAIL"} ${name} ${w}x${h} dark=${darkish} overflow=${overflow} cta=${info.ctaVisible} h1=${JSON.stringify(info.h1)}`
  );
  if (!ok) fails.push(name);
  await page.close();
}
await browser.close();
server.close();
if (fails.length) {
  console.error("FAILED", fails.join(","));
  process.exit(1);
}
console.log("viewport matrix pass");
