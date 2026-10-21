const tones = {
  green: 'bg-green',
  income: 'bg-green-strong',
  clay: 'bg-terracotta',
  olive: 'bg-olive',
  neutral: 'bg-ink/30'
};

export default function MetricCard({ tone = 'green', label, value, unit, valueHint, note, valueClassName = 'text-ink', emphasis = false }) {
  return (
    <article className="min-w-0 px-3 py-3.5 sm:min-h-[119px] sm:px-5 sm:py-[18px]">
      <span className={'mb-2 block h-[2px] w-5 ' + (tones[tone] || tones.green)} />
      <p className="text-xs font-medium text-slate-600">{label}</p>
      <div className="mt-1 flex items-baseline gap-1.5">
        <strong className={'tabular min-w-0 truncate text-[24px] leading-snug tracking-tight sm:text-2xl ' + (emphasis ? 'font-bold ' : 'font-semibold ') + valueClassName}>{value}</strong>
        {unit && <span className="shrink-0 text-xs text-slate-500">{unit}</span>}
        {valueHint && <span className="shrink-0 text-xs text-slate-500">{valueHint}</span>}
      </div>
      <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-600">{note}</p>
    </article>
  );
}
