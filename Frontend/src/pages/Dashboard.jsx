import { useEffect, useState } from "react";
import {
  Activity,
  ShieldAlert,
  Bug,
  ShieldCheck,
  ArrowUpRight,
  Radar,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import StatusCard from "../components/StatusCard";
import ChartCard from "../components/ChartCard";
import AlertPopup from "../components/AlertPopup";
import AIRecommendation from "../components/AIRecommendation";

function Dashboard() {
  const [connectionCount, setConnectionCount] = useState(null);

  useEffect(() => {
    let active = true;
    const refreshConnections = () => fetch("http://127.0.0.1:5000/connections")
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => { if (active) setConnectionCount(data.count ?? data.connections?.length ?? 0); })
      .catch(() => { if (active) setConnectionCount(null); });
    refreshConnections();
    const timer = window.setInterval(refreshConnections, 5000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  return (
    <MainLayout>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">Overview</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">Security dashboard</h1>
          <p className="mt-2 text-sm text-slate-400">A summary of your network traffic analyses.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-1 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-300 transition hover:bg-blue-500/20 sm:flex">View insights <ArrowUpRight size={14}/></button>
        </div>
      </div>

      <section className="mb-6 overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-950/60 via-slate-900/90 to-cyan-950/30 p-5 shadow-xl shadow-blue-950/10 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4"><div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-300"><span className="absolute inset-1 rounded-full border border-cyan-400/20"/><span className="absolute inset-3 rounded-full border border-cyan-400/20"/><span className="absolute inset-0 animate-spin rounded-full border-t-2 border-cyan-300/90"/><Radar size={25} className="relative"/></div><div><p className="text-sm font-semibold text-white">Live network analysis</p><p className="mt-1 text-sm text-slate-400">Scanning active connections on this computer.</p></div></div>
          <div className="flex items-center gap-6 sm:gap-9"><div><p className="text-2xl font-bold text-cyan-300">{connectionCount ?? "—"}</p><p className="mt-1 text-xs text-slate-400">Live connections</p></div><div className="border-l border-slate-700 pl-6 sm:pl-9"><p className="flex items-center gap-2 text-sm font-semibold text-emerald-400"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/>Scanning</p><p className="mt-1 text-xs text-slate-400">Refreshes every 5 sec</p></div></div>
        </div>
      </section>

      {/* Status Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <StatusCard
          title="Packets Captured"
          value="125,430"
          percentage="+12%"
          color="text-blue-400"
          icon={<Activity size={28} className="text-blue-400" />}
        />

        <StatusCard
          title="Known Attacks"
          value="18"
          percentage="+3%"
          color="text-red-400"
          icon={<ShieldAlert size={28} className="text-red-400" />}
        />

        <StatusCard
          title="Zero-Day Threats"
          value="3"
          percentage="-1%"
          color="text-yellow-400"
          icon={<Bug size={28} className="text-yellow-400" />}
        />

        <StatusCard
          title="Detection Accuracy"
          value="99.4%"
          percentage="+0.8%"
          color="text-green-400"
          icon={<ShieldCheck size={28} className="text-green-400" />}
        />
      </div>

      {/* Charts and Alerts */}
      <div className="mt-6 grid grid-cols-1 gap-6 2xl:grid-cols-3">
        <div className="2xl:col-span-2">
          <ChartCard />
        </div>

        <AlertPopup />
      </div>

      {/* Bottom Section */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <AIRecommendation />

        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20">
          <h2 className="mb-5 text-lg font-bold">System health</h2>

          <div className="space-y-4">
            <div className="flex justify-between border-b border-slate-800 pb-3 text-sm">
              <span className="text-slate-400">CPU Usage</span>
              <span className="text-green-400">42%</span>
            </div>

            <div className="flex justify-between border-b border-slate-800 pb-3 text-sm">
              <span className="text-slate-400">RAM Usage</span>
              <span className="text-blue-400">58%</span>
            </div>

            <div className="flex justify-between border-b border-slate-800 pb-3 text-sm">
              <span className="text-slate-400">Database</span>
              <span className="text-green-400">Connected</span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-400">ML Model</span>
              <span className="text-green-400">Active</span>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
