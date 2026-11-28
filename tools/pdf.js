// Erzeugt die PDFs aus den Probeschularbeit-Seiten: node tools/pdf.js
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const root = path.resolve(__dirname, "..");
  const b = await chromium.launch();
  for (const n of [1, 2]) {
    const p = await b.newPage();
    await p.goto("file://" + path.join(root, `probeschularbeit-${n}.html`), { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(root, `Probeschularbeit-Englisch-${n}.pdf`), format: "A4", preferCSSPageSize: true, printBackground: true });
    console.log("PDF:", `Probeschularbeit-Englisch-${n}.pdf`);
  }
  await b.close();
})();
