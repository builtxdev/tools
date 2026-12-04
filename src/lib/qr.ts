import { encode } from 'uqr';

export interface Qr { size: number; version: number; modules: boolean[][] }

/** Encode text as a QR matrix (no quiet zone; callers add their own margin). */
export function makeQr(text: string, ecc: 'L' | 'M' | 'Q' = 'M'): Qr {
  const r = encode(text, { ecc, border: 0 });
  return { size: r.size, version: r.version, modules: r.data };
}

/** One SVG path for all dark modules, merging horizontal runs so the file stays small. */
export function qrPath(qr: Qr): string {
  let d = '';
  qr.modules.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (!row[x]) continue;
      let w = 1;
      while (row[x + w]) w++;
      d += `M${x} ${y}h${w}v1h-${w}z`;
      x += w - 1;
    }
  });
  return d;
}

/** Standalone SVG with a 4-module quiet zone, ready to download or print. */
export function qrSvg(qr: Qr, color = '#0c0a09'): string {
  const n = qr.size + 8;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${n} ${n}" shape-rendering="crispEdges"><rect x="-4" y="-4" width="${n}" height="${n}" fill="#fff"/><path fill="${color}" d="${qrPath(qr)}"/></svg>`;
}

/** Draw the QR onto a canvas at (x, y), fitting it inside `px` pixels. */
export function drawQr(ctx: CanvasRenderingContext2D, qr: Qr, x: number, y: number, px: number, color = '#0c0a09') {
  const cell = Math.floor(px / qr.size);
  const off = Math.floor((px - cell * qr.size) / 2);
  ctx.fillStyle = color;
  qr.modules.forEach((row, r) => row.forEach((on, c) => { if (on) ctx.fillRect(x + off + c * cell, y + off + r * cell, cell, cell); }));
}
