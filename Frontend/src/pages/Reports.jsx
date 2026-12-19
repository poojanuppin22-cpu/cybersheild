import { useState } from "react";
import { Download, FileText, ServerOff, ShieldCheck } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { downloadReport } from "../services/reportService";

function Reports() {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const savedLive = JSON.parse(localStorage.getItem("cybershield-live-report") || "null");
  const savedConnections = JSON.parse(localStorage.getItem("cybershield-connections-report") || "null");
  const liveResults = Array.isArray(savedLive) ? savedLive : savedLive?.results || [];
  const reports = {
    csv: JSON.parse(localStorage.getItem("cybershield-csv-report") || "null"),
    live: liveResults.length || savedConnections ? { type: "live", results: liveResults, connections: savedConnections?.connections || [], connections_checked_at: savedConnections?.checked_at || null } : null,
  };
  const generate = async (type) => {
    setBusy(type); setError("");
    try { await downloadReport(reports[type] || { type }); }
    catch (err) { setError(err.message || "Unable to generate the report."); }
    finally { setBusy(""); }
  };
  const cards = [
    { type: "csv", title: "CSV analysis report", description: reports.csv ? `${reports.csv.filename} · ${reports.csv.results.length} flows analysed` : "Upload and analyse a CSV from Monitoring to include its findings and cleaning summary." },
    { type: "live", title: "Live inspection report", description: reports.live ? `${reports.live.results.length} sample inspections and ${reports.live.connections.length} active connections from the latest scan.` : "Open Monitoring to scan live connections and run sample traffic analysis." },
  ];
  return <MainLayout><div className="mx-auto max-w-5xl"><p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Documentation</p><h1 className="mt-1 text-3xl font-bold">Security reports</h1><p className="mt-2 text-slate-400">Download presentation-ready reports from your latest analyses.</p>{error && <div className="mt-6 flex gap-3 rounded-xl border border-red-900 bg-red-950/40 p-4 text-red-200"><ServerOff className="mt-0.5 shrink-0 text-red-400" size={20}/><p className="font-medium">{error}</p></div>}<section className="mt-8 grid gap-5 md:grid-cols-2">{cards.map(({ type, title, description }) => <article key={type} className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-blue-950/30 p-7"><FileText className="text-cyan-400" size={32}/><h2 className="mt-5 text-xl font-bold">{title}</h2><p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{description}</p><button onClick={() => generate(type)} disabled={Boolean(busy)} className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:opacity-60"><Download size={18}/>{busy === type ? "Preparing PDF..." : "Download PDF"}</button></article>)}</section><section className="mt-6 rounded-2xl border border-emerald-900/70 bg-emerald-950/20 p-6"><div className="flex items-center gap-3"><ShieldCheck className="text-emerald-400"/><div><h2 className="font-semibold">What’s included</h2><p className="mt-1 text-sm text-slate-400">Detection totals, flow-by-flow findings, and CSV cleaning details where applicable.</p></div></div></section></div></MainLayout>;
}
export default Reports;
