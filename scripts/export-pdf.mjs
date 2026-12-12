// Exporta a apresentação HTML para PDF (1 slide = 1 página, 16:9) e gera screenshots de validação.
// Uso: node scripts/export-pdf.mjs
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(root, "index.html").replace(/\\/g, "/");
const outDir = path.join(root, "output");
const shotDir = path.join(outDir, "screenshots");
fs.mkdirSync(shotDir, { recursive: true });

const url = "file:///" + indexPath;
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({
  viewport: { width: 1920, height: 1080 },
  reducedMotion: "reduce",
});

await page.goto(url, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
// garante que todas as imagens carregaram
await page.evaluate(() =>
  Promise.all(
    Array.from(document.images).map((img) =>
      img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; })
    )
  )
);

const count = await page.locator(".slide").count();
console.log(`Slides encontrados: ${count}`);

// Screenshots de cada slide (modo apresentação)
for (let i = 0; i < count; i++) {
  await page.evaluate((idx) => {
    document.querySelectorAll(".slide").forEach((s, j) =>
      s.classList.toggle("is-active", j === idx)
    );
  }, i);
  await page.waitForTimeout(120);
  const name = String(i + 1).padStart(2, "0");
  await page.screenshot({
    path: path.join(shotDir, `slide-${name}.png`),
    clip: { x: 0, y: 0, width: 1920, height: 1080 },
  });
}
console.log(`Screenshots salvos em ${shotDir}`);

// PDF: emulação de impressão, um slide por página
await page.emulateMedia({ media: "print" });
await page.pdf({
  path: path.join(outDir, "DevConverge-LATAM-HER-2026-Abertura.pdf"),
  preferCSSPageSize: true,
  printBackground: true,
});

await browser.close();
console.log("PDF gerado em", path.join(outDir, "DevConverge-LATAM-HER-2026-Abertura.pdf"));
