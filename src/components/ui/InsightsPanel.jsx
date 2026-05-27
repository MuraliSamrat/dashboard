import { TrendingUp, TrendingDown, Calendar, Award, Target } from 'lucide-react';
import { formatCurrency } from '../../utils/dataUtils';

// InsightRow — a single insight line item
function InsightRow({ icon: Icon, color, label, value }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-50 last:border-0">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon size={15} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm font-semibold text-slate-700 truncate">{value}</p>
      </div>
    </div>
  );
}

export default function InsightsPanel({ kpis }) {
  const { highMonth, lowMonth, growth, bestRep, bestRepRev, targetPct } = kpis;

  const insights = [
    {
      icon: TrendingUp,
      color: 'bg-emerald-50 text-emerald-600',
      label: 'Best performing month',
      value: highMonth,
    },
    {
      icon: TrendingDown,
      color: 'bg-rose-50 text-rose-600',
      label: 'Lowest revenue month',
      value: lowMonth,
    },
    {
      icon: Award,
      color: 'bg-indigo-50 text-indigo-600',
      label: 'Top sales rep',
      value: `${bestRep} — ${formatCurrency(bestRepRev)}`,
    },
    {
      icon: Target,
      color: targetPct >= 100 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600',
      label: 'Overall target achievement',
      value: `${targetPct}% of target`,
    },
    {
      icon: Calendar,
      color: 'bg-violet-50 text-violet-600',
      label: 'Month-over-month growth',
      value: growth !== null ? `${growth >= 0 ? '+' : ''}${growth}%` : 'N/A',
    },
  ];

  return (
    <div className="divide-y divide-slate-50">
      {insights.map(ins => (
        <InsightRow key={ins.label} {...ins} />
      ))}
    </div>
  );
}
