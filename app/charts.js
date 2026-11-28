// Small SVG chart builders. Each returns an SVG string; the views wrap them
// in <figure> elements with a title and a source caption. No library: the
// charts are plain path/rect/text generated from the data in data.js.

import { esc, fmtCompact, fmtNum } from './format.js';

export const PALETTE = [
  '#0e6b63', // teal
  '#d98e2b', // amber
  '#c14b3a', // terracotta
  '#5b7183', // slate
  '#7ba05b', // sage
  '#7a4a7e', // plum
  '#c9a86a', // sand
  '#3a7ca5', // steel blue
  '#8c8c8c', // grey
];

const GRID = '#e3ddd0';
const AXIS = '#8a8378';
const TEXT = '#4a463e';

function round2(n) {
  return Math.round(n * 100) / 100;
}

// Evenly spaced "nice" tick values from 0 (or below zero) up to max.
function ticks(min, max, count = 4) {
  const span = max - min || 1;
  const step0 = span / count;
  const mag = 10 ** Math.floor(Math.log10(step0));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0) ?? 10 * mag;
  const out = [];
  for (let v = Math.ceil(min / step) * step; v <= max + step / 100; v += step) out.push(round2(v));
  return out;
}

// Line/area chart for a time series. points: [{x, y}], xLabel formats x values.
export function lineChart({ points, width = 680, height = 280, color = PALETTE[0], yFormat = fmtCompact, labelEvery = 1 }) {
  const pad = { l: 52, r: 14, t: 14, b: 26 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMax = Math.max(...ys) * 1.08;
  const X = (x) => pad.l + ((x - xMin) / (xMax - xMin || 1)) * iw;
  const Y = (y) => pad.t + ih - (y / yMax) * ih;
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${round2(X(p.x))} ${round2(Y(p.y))}`).join(' ');
  const area = `${line} L${round2(X(xMax))} ${round2(Y(0))} L${round2(X(xMin))} ${round2(Y(0))} Z`;
  const grid = ticks(0, yMax)
    .map(
      (t) =>
        `<line x1="${pad.l}" x2="${width - pad.r}" y1="${round2(Y(t))}" y2="${round2(Y(t))}" stroke="${GRID}"/>` +
        `<text x="${pad.l - 6}" y="${round2(Y(t) + 4)}" text-anchor="end" class="chart-axis">${esc(yFormat(t))}</text>`,
    )
    .join('');
  const xLabels = points
    .filter((_, i) => i % labelEvery === 0 || i === points.length - 1)
    .map(
      (p) =>
        `<text x="${round2(X(p.x))}" y="${height - 6}" text-anchor="middle" class="chart-axis">${esc(p.x)}</text>`,
    )
    .join('');
  const dots = points
    .map((p) => `<circle cx="${round2(X(p.x))}" cy="${round2(Y(p.y))}" r="2.6" fill="${color}"><title>${esc(p.x)}: ${esc(yFormat(p.y))}</title></circle>`)
    .join('');
  const last = points[points.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Line chart">
  ${grid}
  <path d="${area}" fill="${color}" opacity="0.12"/>
  <path d="${line}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  ${dots}
  <text x="${round2(X(last.x))}" y="${round2(Y(last.y) - 10)}" text-anchor="end" class="chart-value">${esc(yFormat(last.y))}</text>
  ${xLabels}
</svg>`;
}

// Vertical bars, values may be negative (e.g. GDP growth in 2020).
export function barChart({ bars, width = 680, height = 260, color = PALETTE[0], yFormat = (v) => fmtNum(v, 0), valueFormat = null }) {
  const pad = { l: 40, r: 10, t: 20, b: 26 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const values = bars.map((b) => b.value);
  const yMin = Math.min(0, ...values);
  const yMax = Math.max(0, ...values) * 1.15;
  const Y = (v) => pad.t + ih - ((v - yMin) / (yMax - yMin || 1)) * ih;
  const slot = iw / bars.length;
  const bw = Math.min(44, slot * 0.62);
  const grid = ticks(yMin, yMax)
    .map(
      (t) =>
        `<line x1="${pad.l}" x2="${width - pad.r}" y1="${round2(Y(t))}" y2="${round2(Y(t))}" stroke="${GRID}"/>` +
        `<text x="${pad.l - 6}" y="${round2(Y(t) + 4)}" text-anchor="end" class="chart-axis">${esc(yFormat(t))}</text>`,
    )
    .join('');
  const rects = bars
    .map((b, i) => {
      const x = pad.l + slot * i + (slot - bw) / 2;
      const y0 = Y(Math.max(0, b.value));
      const y1 = Y(Math.min(0, b.value));
      const fill = b.value < 0 ? PALETTE[2] : color;
      const label = valueFormat ? valueFormat(b.value) : yFormat(b.value);
      return `<rect x="${round2(x)}" y="${round2(y0)}" width="${round2(bw)}" height="${round2(Math.max(1, y1 - y0))}" rx="3" fill="${fill}"><title>${esc(b.label)}: ${esc(label)}</title></rect>
  <text x="${round2(x + bw / 2)}" y="${round2(b.value < 0 ? y1 + 14 : y0 - 5)}" text-anchor="middle" class="chart-value">${esc(label)}</text>
  <text x="${round2(x + bw / 2)}" y="${height - 6}" text-anchor="middle" class="chart-axis">${esc(b.label)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Bar chart">
  ${grid}
  <line x1="${pad.l}" x2="${width - pad.r}" y1="${round2(Y(0))}" y2="${round2(Y(0))}" stroke="${AXIS}" stroke-width="1"/>
  ${rects}
</svg>`;
}

// Horizontal bars with the value printed at the end of each bar. Rows may
// carry their own colour; `max` fixes the scale (defaults to the largest).
export function hBars({ rows, width = 680, rowHeight = 30, max = null, labelWidth = 170 }) {
  const height = rows.length * rowHeight + 8;
  const scaleMax = max ?? Math.max(...rows.map((r) => r.value)) * 1.02;
  const barArea = width - labelWidth - 78;
  const items = rows
    .map((r, i) => {
      const y = i * rowHeight + 4;
      const w = Math.max(2, (r.value / scaleMax) * barArea);
      const fill = r.color ?? PALETTE[i % PALETTE.length];
      return `<text x="${labelWidth - 8}" y="${y + rowHeight / 2 + 4}" text-anchor="end" class="chart-label">${esc(r.label)}</text>
  <rect x="${labelWidth}" y="${y + 4}" width="${round2(w)}" height="${rowHeight - 10}" rx="3" fill="${fill}"><title>${esc(r.label)}: ${esc(r.display)}</title></rect>
  <text x="${round2(labelWidth + w + 7)}" y="${y + rowHeight / 2 + 4}" class="chart-value">${esc(r.display)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Horizontal bar chart">${items}</svg>`;
}

// Donut chart; the legend is rendered as HTML next to it by the views.
export function donut({ slices, size = 230, thickness = 34 }) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;
  const rIn = r - thickness;
  let angle = -Math.PI / 2;
  const arcs = slices
    .map((s, i) => {
      const sweep = (s.value / total) * Math.PI * 2;
      const a0 = angle;
      const a1 = angle + sweep;
      angle = a1;
      const large = sweep > Math.PI ? 1 : 0;
      const p = (a, rad) => `${round2(cx + rad * Math.cos(a))} ${round2(cy + rad * Math.sin(a))}`;
      const d = `M${p(a0, r)} A${r} ${r} 0 ${large} 1 ${p(a1, r)} L${p(a1, rIn)} A${rIn} ${rIn} 0 ${large} 0 ${p(a0, rIn)} Z`;
      return `<path d="${d}" fill="${s.color ?? PALETTE[i % PALETTE.length]}"><title>${esc(s.label)}: ${esc(s.display ?? '')}</title></path>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="Donut chart">${arcs}</svg>`;
}

// One horizontal bar split into segments that sum to 100 (age structure).
export function stackedBar({ segments, width = 680, height = 46 }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let x = 0;
  const parts = segments
    .map((s, i) => {
      const w = (s.value / total) * width;
      const fill = s.color ?? PALETTE[i % PALETTE.length];
      const label =
        w > 90
          ? `<text x="${round2(x + w / 2)}" y="${height / 2 + 5}" text-anchor="middle" class="chart-onbar">${esc(s.display)}</text>`
          : '';
      const rect = `<rect x="${round2(x)}" y="4" width="${round2(Math.max(0, w - 2))}" height="${height - 8}" rx="4" fill="${fill}"><title>${esc(s.label)}: ${esc(s.display)}</title></rect>${label}`;
      x += w;
      return rect;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Stacked bar chart">${parts}</svg>`;
}
