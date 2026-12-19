function StatusCard({ title, value, percentage, color, icon }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/75 p-5 shadow-xl shadow-slate-950/30 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-blue-950/30">
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl transition group-hover:bg-blue-500/20" />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">{value}</p>
          <p className={`mt-3 text-sm font-semibold ${color}`}>{percentage} <span className="font-normal text-slate-500">vs. last week</span></p>
        </div>
        <div className="relative rounded-xl border border-slate-700/70 bg-slate-800/80 p-3 shadow-lg shadow-black/10">{icon}</div>
      </div>
    </div>
  );
}

export default StatusCard;
