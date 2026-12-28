// Small helpers for the monthly commit data returned by /api/activity.
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const sum = (counts) => Object.values(counts).reduce((a, b) => a + b, 0);

export const yearsOf = (months) => [...new Set(Object.keys(months).map((key) => key.slice(0, 4)))].sort();

// Twelve entries, one per month, for a single year or for all years together.
export function byMonth(months, year) {
  return MONTHS.map((label, i) => {
    const suffix = `-${String(i + 1).padStart(2, '0')}`;
    const counts = {};
    Object.entries(months)
      .filter(([key]) => key.endsWith(suffix) && (year === 'all' || key.startsWith(year)))
      .forEach(([, value]) => Object.entries(value).forEach(([lang, n]) => { counts[lang] = (counts[lang] || 0) + n; }));
    return { label, counts, total: sum(counts) };
  });
}

// Languages ordered by their number of commits over all time, so colours stay put.
export function languagesOf(months) {
  const totals = {};
  Object.values(months).forEach((value) => Object.entries(value).forEach(([lang, n]) => { totals[lang] = (totals[lang] || 0) + n; }));
  return Object.keys(totals).sort((a, b) => totals[b] - totals[a]);
}
