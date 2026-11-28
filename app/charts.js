// Small SVG charts, drawn by hand — no chart library, so the first load stays tiny.

import { moneyShort } from './format.js';

// A donut of spending by category. slices: [{label, value, color}]
export function donutChart(slices, total) {
  const size = 190;
  const centre = size / 2;
  const radius = 78;
  const hole = 52;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const rings = slices
    .filter((s) => s.value > 0)
    .map((s) => {
      const frac = s.value / total;
      const len = frac * circumference;
      const dash = `${Math.max(len - 2, 0)} ${circumference - Math.max(len - 2, 0)}`;
      const ring = `<circle cx="${centre}" cy="${centre}" r="${radius}" fill="none" stroke="${s.color}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" />`;
      offset += len;
      return ring;
    })
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total ${moneyShort(total)}">
  <circle cx="${centre}" cy="${centre}" r="${hole}" fill="#fffdf7" />
  ${rings}
  <text x="${centre}" y="${centre - 4}" text-anchor="middle" class="donut-total">${moneyShort(total)}</text>
  <text x="${centre}" y="${centre + 16}" text-anchor="middle" class="donut-centre">spent in Nov</text>
</svg>`;
}

// A simple vertical bar chart. bars: [{label, value, color}], max sets the scale.
export function barChart(bars, max) {
  const width = 560;
  const height = 190;
  const base = height - 26;
  const slot = width / bars.length;
  const bw = Math.min(42, slot * 0.55);
  const rects = bars
    .map((b, i) => {
      const h = Math.max(3, (b.value / max) * (base - 34));
      const x = slot * i + (slot - bw) / 2;
      const y = base - h;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="4" fill="${b.color}" />
  <text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#22302a">${moneyShort(b.value)}</text>
  <text x="${(x + bw / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6b756e">${b.label}</text>`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="auto" role="img" aria-label="Monthly spending bar chart">
  <line x1="0" y1="${base}" x2="${width}" y2="${base}" stroke="#e3dcc9" stroke-width="1" />
  ${rects}
</svg>`;
}
