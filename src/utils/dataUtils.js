import Papa from 'papaparse';

// ─── Parse raw CSV string into an array of row objects ───────────────────────
export function parseCSV(rawCsv) {
  const result = Papa.parse(rawCsv.trim(), {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true, // auto-converts numbers
  });
  return result.data;
}

// ─── Format a number as compact currency: 142000 → "$142K" ──────────────────
export function formatCurrency(value) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000)     return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value}`;
}

// ─── Full dollar format for tooltips: 142000 → "$142,000" ───────────────────
export function formatFullCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

// ─── Month ordering so charts display Jan → Jun correctly ────────────────────
const MONTH_ORDER = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export function sortByMonth(a, b) {
  return MONTH_ORDER.indexOf(a.month) - MONTH_ORDER.indexOf(b.month);
}

// ─── Aggregate rows by month → { month, revenue, target, deals } ─────────────
export function getMonthlyTotals(rows) {
  const map = {};
  rows.forEach(r => {
    if (!map[r.month]) map[r.month] = { month: r.month, revenue: 0, target: 0, deals: 0 };
    map[r.month].revenue += r.revenue   || 0;
    map[r.month].target  += r.target    || 0;
    map[r.month].deals   += r.deals_closed || 0;
  });
  return Object.values(map).sort(sortByMonth);
}

// ─── Aggregate rows by sales rep → sorted descending by revenue ───────────────
export function getRepTotals(rows) {
  const map = {};
  rows.forEach(r => {
    const rep = r.sales_rep || 'Unknown';
    if (!map[rep]) map[rep] = { rep, revenue: 0, deals: 0 };
    map[rep].revenue += r.revenue      || 0;
    map[rep].deals   += r.deals_closed || 0;
  });
  return Object.values(map).sort((a, b) => b.revenue - a.revenue);
}

// ─── Aggregate rows by product category ──────────────────────────────────────
export function getCategoryTotals(rows) {
  const map = {};
  rows.forEach(r => {
    const cat = r.category || 'Other';
    if (!map[cat]) map[cat] = { category: cat, revenue: 0 };
    map[cat].revenue += r.revenue || 0;
  });
  return Object.values(map).sort((a, b) => b.revenue - a.revenue);
}

// ─── Derive all KPI values from raw rows ─────────────────────────────────────
export function getKPIs(rows, monthlyTotals, repTotals) {
  const totalRevenue  = rows.reduce((s, r) => s + (r.revenue || 0), 0);
  const totalTarget   = rows.reduce((s, r) => s + (r.target  || 0), 0);
  const totalDeals    = rows.reduce((s, r) => s + (r.deals_closed || 0), 0);
  const avgMonthly    = monthlyTotals.length ? Math.round(totalRevenue / monthlyTotals.length) : 0;
  const targetPct     = totalTarget ? Math.round((totalRevenue / totalTarget) * 100) : 0;
  const bestRep       = repTotals[0]?.rep || '—';
  const bestRepRev    = repTotals[0]?.revenue || 0;

  // Month with highest / lowest revenue
  const sorted        = [...monthlyTotals].sort((a, b) => b.revenue - a.revenue);
  const highMonth     = sorted[0]?.month || '—';
  const lowMonth      = sorted[sorted.length - 1]?.month || '—';

  // MoM growth: last month vs previous month
  let growth = null;
  if (monthlyTotals.length >= 2) {
    const last = monthlyTotals[monthlyTotals.length - 1].revenue;
    const prev = monthlyTotals[monthlyTotals.length - 2].revenue;
    growth = prev ? (((last - prev) / prev) * 100).toFixed(1) : null;
  }

  return { totalRevenue, totalTarget, totalDeals, avgMonthly, targetPct, bestRep, bestRepRev, highMonth, lowMonth, growth };
}
