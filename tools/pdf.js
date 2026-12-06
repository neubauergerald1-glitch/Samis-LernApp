// Erzeugt die PDFs aus den Probeschularbeit-Seiten.
//   node tools/pdf.js          -> Englisch 1–2
//   node tools/pdf.js deutsch  -> Deutsch 1–4
const { chromium } = require("playwright");
const path = require("path");
const SETS = {
  englisch: [1, 2].map(n => [`probeschularbeit-${n}.html`, `Probeschularbeit-Englisch-${n}.pdf`]),
  deutsch: [1, 2, 3, 4].map(n => [`probeschularbeit-deutsch-${n}.html`, `Probeschularbeit-Deutsch-${n}.pdf`]),
};
(async () => {
  const root = path.resolve(__dirname, "..");
  const b = await chromium.launch();
  for (const [src, out] of SETS[process.argv[2] || "englisch"]) {
    const p = await b.newPage();
    await p.goto("file://" + path.join(root, src), { waitUntil: "networkidle" });
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: path.join(root, out), format: "A4", preferCSSPageSize: true, printBackground: true });
    console.log("PDF:", out);
  }
  await b.close();
})();
