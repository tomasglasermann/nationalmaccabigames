// Renders flyer.html to a print-ready PDF (US Letter) and a 300 dpi PNG.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 816, height: 1056 }, deviceScaleFactor: 3.125 });
  await p.goto('file://' + __dirname + '/flyer.html');
  await p.waitForTimeout(500);
  await p.screenshot({ path: __dirname + '/nmb-flyer.png' });
  await p.pdf({ path: __dirname + '/nmb-flyer.pdf', width: '8.5in', height: '11in', printBackground: true, pageRanges: '1' });
  await b.close();
})();
