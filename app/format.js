// Number and text formatting helpers shared by the views and the charts.

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// 285721236 -> "285,721,236"
export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

// 4.925 -> "4.93" (fixed decimals, trimmed by the caller when needed)
export function fmtNum(n, digits = 1) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

// 285721236 -> "285.7M"; 1396.3 (billions) handled by fmtBillions below.
export function fmtCompact(n) {
  if (Math.abs(n) >= 1e9) return `${trimZero(n / 1e9)}B`;
  if (Math.abs(n) >= 1e6) return `${trimZero(n / 1e6)}M`;
  if (Math.abs(n) >= 1e3) return `${trimZero(n / 1e3)}k`;
  return fmtNum(n, 0);
}

function trimZero(n) {
  const s = n.toFixed(1);
  return s.endsWith('.0') ? s.slice(0, -2) : s;
}

// Share of a total as a percentage string: sharePct(50759000, 284438400) -> "17.8%"
export function sharePct(part, total, digits = 1) {
  if (!total) return '—';
  return `${fmtNum((part / total) * 100, digits)}%`;
}
