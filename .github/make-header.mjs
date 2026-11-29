// Builds the README header: pixel block letters with an offset outline echo.
// Usage: node make-header.mjs <out.svg> <preview.html>
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [, , outSvg, outHtml] = process.argv;

const TEXT = 'FLAGSHIP / UI-DESIGN';
const COLOR = '#4D5BFF';

const G = {
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  '/': ['00001', '00001', '00010', '00100', '01000', '10000', '10000'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
};

const CW = 9, CH = 8;        // cell size
const GAP = 1.3;             // gap between cells of one letter
const COLS = 6, ROWS = 8;    // a 5x7 glyph thickened by one cell right and down
const LETTER = CW * 1.4;     // space between letters
const SPACE = CW * 2.2;      // width of a space character
const DX = 6, DY = 6;        // echo offset
const PAD = 8;
const r = (n) => Math.round(n * 100) / 100;

let x = PAD;
const cells = [];
const edges = [];

for (const ch of TEXT) {
  if (ch === ' ') { x += SPACE; continue; }
  const g = G[ch];
  if (!g) throw new Error(`no glyph for "${ch}"`);
  const src = (c, row) => row >= 0 && row < 7 && c >= 0 && c < 5 && g[row][c] === '1';
  // every source pixel fills a 2x2 block, so strokes are two cells thick
  const on = (c, row) => src(c, row) || src(c - 1, row) || src(c, row - 1) || src(c - 1, row - 1);
  for (let row = 0; row < ROWS; row++) {
    for (let c = 0; c < COLS; c++) {
      if (!on(c, row)) continue;
      const px = x + c * CW, py = PAD + row * CH;
      cells.push(`M${r(px)} ${r(py)}h${r(CW - GAP)}v${r(CH - GAP)}h-${r(CW - GAP)}z`);
      // echo: only the outer boundary of the letter, shifted down and right
      const ex = px + DX, ey = py + DY, w = CW - GAP, h = CH - GAP;
      const right = on(c + 1, row) ? CW : w, down = on(c, row + 1) ? CH : h;
      if (!on(c, row - 1)) edges.push(`M${r(ex)} ${r(ey)}h${r(right)}`);
      if (!on(c, row + 1)) edges.push(`M${r(ex)} ${r(ey + h)}h${r(right)}`);
      if (!on(c - 1, row)) edges.push(`M${r(ex)} ${r(ey)}v${r(down)}`);
      if (!on(c + 1, row)) edges.push(`M${r(ex + w)} ${r(ey)}v${r(down)}`);
    }
  }
  x += COLS * CW + LETTER;
}

const W = r(x - LETTER + DX + PAD);
const H = r(PAD + ROWS * CH + DY + PAD);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t">
<title id="t">flagship-ui-design</title>
<path d="${edges.join('')}" fill="none" stroke="${COLOR}" stroke-width="1.3" stroke-linecap="square"/>
<path d="${cells.join('')}" fill="${COLOR}"/>
</svg>
`;

mkdirSync(dirname(outSvg), { recursive: true });
writeFileSync(outSvg, svg);

if (outHtml) {
  const uri = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
  const panel = (bg, label, fg) =>
    `<div style="background:${bg};padding:32px 24px;text-align:center">
       <img src="${uri}" width="760" alt="flagship-ui-design">
       <p style="font:13px system-ui;color:${fg};margin:14px 0 0">${label}</p>
     </div>`;
  writeFileSync(outHtml, `<!doctype html><meta charset="utf-8"><title>Header preview</title>
<body style="margin:0">
${panel('#ffffff', 'GitHub light (#ffffff), shown at 760 px', '#59636e')}
${panel('#0d1117', 'GitHub dark (#0d1117), shown at 760 px', '#9198a1')}
</body>`);
}

console.log(`viewBox ${W} x ${H}, ${cells.length} cells, ${edges.length} edge segments, ${svg.length} bytes`);
