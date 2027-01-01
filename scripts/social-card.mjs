import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { portfolio } from '../src/data/portfolio.ts';

const read = (path, encoding) => readFile(new URL(path, import.meta.url), encoding);
const font = (await read('../public/fonts/bodoni-moda-latin-wght.woff2')).toString('base64');
const tokens = (await read('../src/styles/brick-tokens.css', 'utf8'))
  .replace('/fonts/bodoni-moda-latin-wght.woff2', `data:font/woff2;base64,${font}`);
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><style>
    ${tokens}
    * { box-sizing: border-box; } body { margin: 0; padding: 60px 72px; width: 1200px; height: 630px; background: var(--bg); color: var(--text); font-family: var(--sans); }
    .top { display:flex; justify-content:space-between; color:var(--accent); font:23px var(--mono); padding-bottom:26px; border-bottom:1px solid var(--border); }
    .role { color:var(--text-muted); font-size:24px; margin:48px 0 14px; } h1 { font:800 84px/1.02 var(--display); letter-spacing:var(--headline-spacing); margin:0; }
    .sub { color:var(--text); font-size:34px; line-height:1.25; margin:26px 0 0; letter-spacing:-0.5px; } .sub span { color:var(--accent); white-space:nowrap; }
    .bottom { display:flex; justify-content:space-between; color:var(--text-muted); font:22px var(--mono); margin-top:48px; padding-top:24px; border-top:1px solid var(--border); }
  </style><div class="top"><span>Petko (Pete) Pavlovski</span><span>cargopete.com</span></div><p class="role">${portfolio.focus}</p><h1>${portfolio.role}</h1><p class="sub">Rust, SQL and Parquet,<br><span>built in public.</span></p><div class="bottom"><span>burrmill / nuthatch / kitbag / Matchstick / Graphcast</span><span>Sofia · remote</span></div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL('../public/social-card.png', import.meta.url).pathname });
  console.log('Wrote public/social-card.png (1200 × 630).');
} finally {
  await browser.close();
}
