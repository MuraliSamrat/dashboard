// SectionCard — a titled white card that wraps a chart or table section
export default function SectionCard({ title, subtitle, children, className = '' }) {
  return (
    <div className={`card p-6 ${className}`}>
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-800">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
