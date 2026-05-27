import { DollarSign, TrendingUp, BarChart2, Target, Users } from 'lucide-react';
import { useSalesData } from './hooks/useSalesData';
import { formatCurrency } from './utils/dataUtils';
import KpiCard            from './components/ui/KpiCard';
import SectionCard        from './components/ui/SectionCard';
import InsightsPanel      from './components/ui/InsightsPanel';
import RevenueAreaChart   from './components/charts/RevenueAreaChart';
import TargetVsActualChart from './components/charts/TargetVsActualChart';
import RepBarChart        from './components/charts/RepBarChart';
import CategoryDonut      from './components/charts/CategoryDonut';

export default function App() {
  // All data derived from the CSV in one hook call
  const { monthly, reps, categories, kpis } = useSalesData();
  const { totalRevenue, totalDeals, avgMonthly, targetPct, bestRep, growth } = kpis;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Top navbar ─────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <BarChart2 size={15} className="text-white" />
            </div>
            <span className="font-semibold text-slate-800 text-sm">SalesIQ</span>
            <span className="text-slate-300 text-sm">|</span>
            <span className="text-slate-400 text-sm">IT Sales Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
              Jan – Jun 2024
            </span>
          </div>
        </div>
      </header>

      {/* ── Main content ───────────────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Page title */}
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Executive Overview</h1>
          <p className="text-sm text-slate-400 mt-0.5">H1 2024 · All Products · All Regions</p>
        </div>

        {/* ── KPI cards row ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <KpiCard
            label="Total Revenue"
            value={formatCurrency(totalRevenue)}
            sub="H1 2024"
            icon={DollarSign}
            color="indigo"
            trend={growth}
          />
          <KpiCard
            label="Total Deals"
            value={totalDeals.toLocaleString()}
            sub="Deals closed"
            icon={BarChart2}
            color="violet"
          />
          <KpiCard
            label="Avg Monthly"
            value={formatCurrency(avgMonthly)}
            sub="Per month"
            icon={TrendingUp}
            color="emerald"
          />
          <KpiCard
            label="Target Achievement"
            value={`${targetPct}%`}
            sub={targetPct >= 100 ? 'Above target 🎯' : 'Below target'}
            icon={Target}
            color={targetPct >= 100 ? 'emerald' : 'amber'}
          />
          <KpiCard
            label="Top Performer"
            value={bestRep.split(' ')[0]} // first name only for compact display
            sub={bestRep}
            icon={Users}
            color="rose"
          />
        </div>

        {/* ── Revenue trend + Target vs Actual ──────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SectionCard
            title="Monthly Revenue Trend"
            subtitle="Total revenue across all products per month"
          >
            <RevenueAreaChart data={monthly} />
          </SectionCard>

          <SectionCard
            title="Target vs Actual"
            subtitle="Green = achieved · Red = missed · Gray = target"
          >
            <TargetVsActualChart data={monthly} />
          </SectionCard>
        </div>

        {/* ── Sales reps + Category breakdown ───────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SectionCard
              title="Sales Rep Performance"
              subtitle="Revenue generated per representative — sorted descending"
            >
              <RepBarChart data={reps} />
            </SectionCard>
          </div>

          <SectionCard
            title="Revenue by Category"
            subtitle="Breakdown across product categories"
          >
            <CategoryDonut data={categories} />
          </SectionCard>
        </div>

        {/* ── Insights panel ────────────────────────────────────────────── */}
        <SectionCard
          title="Business Insights"
          subtitle="Key takeaways from H1 data"
        >
          <InsightsPanel kpis={kpis} />
        </SectionCard>

      </main>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
        <p className="text-xs text-slate-300">Built with Claude Code · React · Recharts · Deployed on Vercel</p>
      </footer>
    </div>
  );
}
