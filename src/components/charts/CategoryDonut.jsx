import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatFullCurrency } from '../../utils/dataUtils';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#3b82f6'];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700">{payload[0].name}</p>
      <p style={{ color: payload[0].payload.fill }}>{formatFullCurrency(payload[0].value)}</p>
    </div>
  );
}

export default function CategoryDonut({ data }) {
  const total = data.reduce((s, d) => s + d.revenue, 0);

  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={88}
          paddingAngle={3}
          dataKey="revenue"
          nameKey="category"
        >
          {data.map((entry, i) => (
            <Cell key={entry.category} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 12, color: '#64748b', paddingTop: 8 }}
          formatter={(value, entry) => (
            <span>{value} — {Math.round((entry.payload.revenue / total) * 100)}%</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
