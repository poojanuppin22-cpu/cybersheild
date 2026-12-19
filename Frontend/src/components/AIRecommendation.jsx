import { Bot, Check } from "lucide-react";

const recommendations = [
  "Block suspicious IP 192.168.1.20",
  "Increase firewall logging",
  "Scan affected endpoint",
  "Monitor unusual outbound traffic",
];

function AIRecommendation() {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-blue-900/60 bg-gradient-to-br from-slate-900 to-blue-950/35 p-6 shadow-xl shadow-slate-950/20">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl" />
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-xl bg-blue-500/10 p-2 text-blue-400"><Bot size={21} /></span>
        <div><h2 className="text-lg font-semibold">AI Recommendations</h2><p className="text-xs text-slate-500">Prioritised next actions</p></div>
      </div>
      <ul className="relative space-y-3 text-sm text-slate-300">
        {recommendations.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-400"><Check size={13} /></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AIRecommendation;
