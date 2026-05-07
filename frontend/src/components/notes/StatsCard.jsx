export default function StatsCard({ label, value, detail, icon: Icon }) {
  return (
    <div className="glass rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-glow">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight">{value}</p>
        </div>
        <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-300">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 min-h-8 text-xs font-medium leading-4 text-slate-500 dark:text-slate-400">{detail}</p>
    </div>
  );
}
