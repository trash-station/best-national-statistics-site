// Number and text formatting for Indonesia in Numbers. Everything here is
// plain arithmetic on the figures in data.js — no network, no dates from the
// clock, so every render is identical.

export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function fmtMillions(n) {
  return n.toFixed(1) + 'm';
}

export function fmtPct(n, digits = 2) {
  return n.toFixed(digits).replace(/\.?0+$/, '') + '%';
}

export function fmtMoneyB(n) {
  return '$' + n.toLocaleString('en-US') + 'B';
}

export function fmtDollars(n) {
  return '$' + fmtInt(n);
}

// A headline card value, by the format named in data.js.
export function headlineValue(item) {
  switch (item.fmt) {
    case 'millions': return item.value.toFixed(1);
    case 'trillions': return '$' + item.value.toFixed(2);
    case 'dollars': return '$' + fmtInt(item.value);
    case 'pct': return item.value.toFixed(2).replace(/\.?0+$/, '');
    case 'years': return item.value.toFixed(1);
    case 'hdi': return item.value.toFixed(2);
    default: return String(item.value);
  }
}

// Short "12.4m" style for chart labels.
export function shortNum(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'm';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(Math.round(n));
}

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
