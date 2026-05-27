import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts';
import { formatCurrency, formatFullCurrency } from '../../utils/dataUtils';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-lg p-3 text-sm min-w-[160px]">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex justify-between gap-4">
          <span style={{ color: p.fill }} className="font-medium">{p.name}</span>
          <span className="text-slate-600">{formatFullCurrency(p.value)}</span>
        </div>
      ))}
      {/* Show % achievement inline in tooltip */}
      {payload.length === 2 && payload[1].value > 0 && (
        <p className={`mt-2 text-xs font-semibold ${
          payload[0].value >= payload[1].value ? 'text-emerald-600' : 'text-rose-500'
        }`}>
          {Math.round((payload[0].value / payload[1].value) * 100)}% of target
        </p>
      )}
    </div>
  );
}

export default function TargetVsActualChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={52} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
        <Legend
          wrapperStyle={{ fontSize: 12, color: '#64748b', paddingTop: 12 }}
          iconType="circle"
          iconSize={8}
        />
        {/* Actual revenue — colour each bar green/red by achievement */}
        <Bar dataKey="revenue" name="Actual" radius={[4, 4, 0, 0]} maxBarSize={28}>
          {data.map(entry => (
            <Cell
              key={entry.month}
              fill={entry.revenue >= entry.target ? '#10b981' : '#f43f5e'}
            />
          ))}
        </Bar>
        {/* Target — always a neutral slate bar */}
        <Bar dataKey="target" name="Target" fill="#e2e8f0" radius={[4, 4, 0, 0]} maxBarSize={28} />
      </BarChart>
    </ResponsiveContainer>
  );
}
