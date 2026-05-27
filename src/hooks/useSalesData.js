import { useMemo } from 'react';
import { parseCSV, getMonthlyTotals, getRepTotals, getCategoryTotals, getKPIs } from '../utils/dataUtils';
import RAW_CSV from '../data/salesData';

// ─── useSalesData ─────────────────────────────────────────────────────────────
// Central data hook — parse CSV once, derive all chart-ready datasets.
// Returns: { rows, monthly, reps, categories, kpis }
export function useSalesData() {
  return useMemo(() => {
    const rows       = parseCSV(RAW_CSV);
    const monthly    = getMonthlyTotals(rows);
    const reps       = getRepTotals(rows);
    const categories = getCategoryTotals(rows);
    const kpis       = getKPIs(rows, monthly, reps);
    return { rows, monthly, reps, categories, kpis };
  }, []); // runs once — RAW_CSV is a constant
}
