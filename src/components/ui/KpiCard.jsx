// KpiCard — displays a single headline metric with label, value, sub-label, and a coloured icon
export default function KpiCard({ label, value, sub, icon: Icon, color = 'indigo', trend }) {
  // color → Tailwind utility mapping (kept small — only what we need)
  const palette = {
    indigo:  { bg: 'bg-indigo-50',   icon: 'text-indigo-600',  badge: 'bg-indigo-100 text-indigo-700' },
    emerald: { bg: 'bg-emerald-50',  icon: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700' },
    violet:  { bg: 'bg-violet-50',   icon: 'text-violet-600',  badge: 'bg-violet-100 text-violet-700' },
    amber:   { bg: 'bg-amber-50',    icon: 'text-amber-600',   badge: 'bg-amber-100 text-amber-700' },
    rose:    { bg: 'bg-rose-50',     icon: 'text-rose-600',    badge: 'bg-rose-100 text-rose-700' },
  };
  const p = palette[color] || palette.indigo;

  return (
    <div className="card p-5 flex flex-col gap-3">
      {/* Icon badge */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${p.bg}`}>
        <Icon size={20} className={p.icon} />
      </div>

      {/* Main value */}
      <div>
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1">{label}</p>
        <p className="text-2xl font-700 text-slate-800 leading-tight">{value}</p>
      </div>

      {/* Optional sub-label + optional trend badge */}
      {(sub || trend !== undefined) && (
        <div className="flex items-center gap-2 mt-auto flex-wrap">
          {sub && <span className="text-xs text-slate-500">{sub}</span>}
          {trend !== null && trend !== undefined && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              parseFloat(trend) >= 0
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-rose-100 text-rose-700'
            }`}>
              {parseFloat(trend) >= 0 ? '▲' : '▼'} {Math.abs(trend)}% MoM
            </span>
          )}
        </div>
      )}
    </div>
  );
}
