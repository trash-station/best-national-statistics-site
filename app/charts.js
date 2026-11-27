// Hand-drawn SVG charts for Indonesia in Numbers. No library, no network:
// every chart is a string of SVG built from the numbers passed in, so the
// same data always draws the same picture.

import { shortNum } from './format.js';

const INK = '#16283c';
const TEAL = '#0e7c7b';
const RED = '#c1272d';
const GOLD = '#d9a441';
const SLATE = '#7a8a99';
const GRID = '#e3ddd0';

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

// A line chart with dots and value labels on the first and last points.
export function lineChart({ years, values, unit, color = TEAL, height = 220, min = null, max = null }) {
  const w = 640; const h = height;
  const padL = 46; const padR = 14; const padT = 18; const padB = 30;
  const lo = min ?? Math.min(...values) * 0.92;
  const hi = max ?? Math.max(...values) * 1.04;
  const x = (i) => padL + (i * (w - padL - padR)) / (values.length - 1);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const gridLines = [0.25, 0.5, 0.75].map((f) => {
    const v = lo + (hi - lo) * f;
    const yy = y(v);
    return `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${fmtTick(v)}</text>`;
  }).join('');
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="${color}"/>`).join('');
  const labels = [0, values.length - 1].map((i) =>
    `<text x="${x(i)}" y="${y(values[i]) - 9}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${values[i]}${unit ? ' ' + unit : ''}</text>`).join('');
  const xlabels = years.map((yr, i) => (i % 2 === 0 || i === years.length - 1)
    ? `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${yr}</text>` : '').join('');
  return svgOpen(w, h, 'Line chart') + gridLines
    + `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`
    + dots + labels + xlabels + '</svg>';
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return shortNum(v);
  if (Math.abs(v) >= 100) return Math.round(v).toString();
  return v.toFixed(1).replace(/\.0$/, '');
}

// Vertical bars with a value on top of each bar.
export function barChart({ labels, values, unit = '', color = TEAL, height = 220, max = null }) {
  const w = 640; const h = height;
  const padL = 10; const padR = 10; const padT = 24; const padB = 30;
  const hi = max ?? Math.max(...values) * 1.08;
  const n = values.length;
  const slot = (w - padL - padR) / n;
  const bw = Math.min(46, slot * 0.62);
  const bars = values.map((v, i) => {
    const bh = Math.max(1, ((v / hi) * (h - padT - padB)));
    const bx = padL + slot * i + (slot - bw) / 2;
    const by = h - padB - bh;
    return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`
      + `<text x="${(bx + bw / 2).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${v}${unit}</text>`
      + `<text x="${(bx + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${labels[i]}</text>`;
  }).join('');
  return svgOpen(w, h, 'Bar chart') + bars + '</svg>';
}

// Horizontal bars: a label, a bar and a value on each row.
export function hbarChart({ rows, color = TEAL, height = null, valueFmt = (v) => shortNum(v) }) {
  const rowH = 34;
  const h = height ?? rows.length * rowH + 12;
  const w = 640;
  const padL = 150; const padR = 64;
  const hi = Math.max(...rows.map((r) => r.value)) * 1.06;
  const body = rows.map((r, i) => {
    const y = 8 + i * rowH;
    const bw = ((r.value / hi) * (w - padL - padR));
    const fill = r.color ?? color;
    return `<text x="${padL - 10}" y="${y + 17}" text-anchor="end" font-size="12.5" fill="${INK}">${r.label}</text>`
      + `<rect x="${padL}" y="${y + 4}" width="${Math.max(2, bw).toFixed(1)}" height="20" rx="3" fill="${fill}"/>`
      + `<text x="${padL + Math.max(2, bw) + 8}" y="${y + 19}" font-size="12.5" font-weight="700" fill="${INK}">${valueFmt(r.value)}</text>`;
  }).join('');
  return svgOpen(w, h, 'Horizontal bar chart') + body + '</svg>';
}

// A donut: wedges with a centre total and a legend underneath.
export function donutChart({ parts, center, height = 260 }) {
  const w = 640; const h = height;
  const cx = 130; const cy = h / 2; const r = 82; const ir = 52;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a = -Math.PI / 2;
  const cols = [TEAL, RED, GOLD, '#3a6ea5', '#5b8c5a', SLATE];
  const wedges = parts.map((p, i) => {
    const frac = p.value / total;
    const a2 = a + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(a); const y1 = cy + r * Math.sin(a);
    const x2 = cx + r * Math.cos(a2); const y2 = cy + r * Math.sin(a2);
    const xi1 = cx + ir * Math.cos(a2); const yi1 = cy + ir * Math.sin(a2);
    const xi2 = cx + ir * Math.cos(a); const yi2 = cy + ir * Math.sin(a);
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi2.toFixed(1)} ${yi2.toFixed(1)} Z`;
    a = a2;
    return `<path d="${d}" fill="${cols[i % cols.length]}"/>`;
  }).join('');
  const legend = parts.map((p, i) => {
    const y = 34 + i * 30;
    return `<rect x="250" y="${y - 11}" width="12" height="12" rx="2" fill="${cols[i % cols.length]}"/>`
      + `<text x="270" y="${y}" font-size="13" fill="${INK}">${p.label} — ${p.value}%</text>`
      + (p.note ? `<text x="270" y="${y + 14}" font-size="11.5" fill="${SLATE}">${p.note}</text>` : '');
  }).join('');
  return svgOpen(w, h, 'Donut chart') + wedges
    + `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="800" fill="${INK}">${center}</text>`
    + `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11.5" fill="${SLATE}">of GDP</text>`
    + legend + '</svg>';
}

// A two-sided population pyramid: men left, women right.
export function pyramid({ bands }) {
  const w = 640; const rowH = 44; const h = bands.length * rowH + 46;
  const mid = w / 2;
  const hi = Math.max(...bands.flatMap((b) => [b.male, b.female])) * 1.08;
  const head = `<text x="${mid - 90}" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="${SLATE}">Men</text>`
    + `<text x="${mid + 90}" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="${SLATE}">Women</text>`;
  const rows = bands.map((b, i) => {
    const y = 30 + i * rowH;
    const mw = (b.male / hi) * (mid - 70);
    const fw = (b.female / hi) * (mid - 70);
    return `<text x="${mid}" y="${y + 21}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${INK}">${b.band}</text>`
      + `<rect x="${(mid - 58 - mw).toFixed(1)}" y="${y + 6}" width="${mw.toFixed(1)}" height="20" rx="3" fill="${TEAL}"/>`
      + `<rect x="${mid + 58}" y="${y + 6}" width="${fw.toFixed(1)}" height="20" rx="3" fill="${RED}"/>`
      + `<text x="${(mid - 64 - mw).toFixed(1)}" y="${y + 21}" text-anchor="end" font-size="12" fill="${INK}">${b.male.toFixed(1)}m</text>`
      + `<text x="${(mid + 64 + fw).toFixed(1)}" y="${y + 21}" font-size="12" fill="${INK}">${b.female.toFixed(1)}m</text>`;
  }).join('');
  const foot = `<text x="${mid}" y="${h - 8}" text-anchor="middle" font-size="11.5" fill="${SLATE}">Millions of people by age band, 2025 estimate (CIA World Factbook)</text>`;
  return svgOpen(w, h, 'Population pyramid') + head + rows + foot + '</svg>';
}
