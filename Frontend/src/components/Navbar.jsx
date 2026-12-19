import { useEffect, useRef, useState } from "react";
import { Bell, CheckCheck, Menu, Search, Settings, ShieldAlert, UserCircle, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const alerts = [
  { title: "DDoS signature detected", detail: "192.168.1.20 · High priority", tone: "text-red-300" },
  { title: "Model scan completed", detail: "Traffic inspection is ready", tone: "text-blue-300" },
  { title: "Settings saved", detail: "Notification preferences updated", tone: "text-emerald-300" },
];

function Navbar({ onMenu }) {
  const [panel, setPanel] = useState(null); const navigate = useNavigate(); const popover = useRef(null);
  useEffect(() => { const close = (event) => { if (popover.current && !popover.current.contains(event.target)) setPanel(null); }; document.addEventListener("mousedown", close); return () => document.removeEventListener("mousedown", close); }, []);
  return <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-[#070b18]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
    <div className="flex items-center gap-3"><button onClick={onMenu} className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 lg:hidden"><Menu size={22}/></button><div><p className="text-sm font-semibold text-white">Security Operations Center</p><p className="hidden text-xs text-slate-500 sm:block">Real-time network protection</p></div></div>
    <div ref={popover} className="relative flex items-center gap-2 sm:gap-4"><div className="relative hidden md:block"><Search size={16} className="absolute left-3 top-2.5 text-slate-500"/><input className="w-52 rounded-lg border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-blue-500" placeholder="Search console..." /></div>
      <button aria-label="Notifications" onClick={() => setPanel(panel === "notifications" ? null : "notifications")} className="relative rounded-lg p-2 text-slate-300 transition hover:bg-slate-800"><Bell size={20}/><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-400"/></button>
      <button aria-label="Open account" onClick={() => setPanel(panel === "account" ? null : "account")} className="rounded-lg text-slate-300 transition hover:text-white"><UserCircle size={29}/></button>
      {panel === "notifications" && <div className="absolute right-10 top-12 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-black/40"><div className="flex items-center justify-between border-b border-slate-800 px-4 py-3"><div><p className="font-semibold text-white">Notifications</p><p className="text-xs text-slate-500">3 recent updates</p></div><button onClick={() => setPanel(null)} className="text-slate-400 hover:text-white"><X size={18}/></button></div>{alerts.map((alert) => <div key={alert.title} className="flex gap-3 border-b border-slate-800 px-4 py-3 last:border-0"><ShieldAlert size={18} className={`mt-0.5 ${alert.tone}`}/><div><p className="text-sm font-medium text-slate-200">{alert.title}</p><p className="mt-1 text-xs text-slate-500">{alert.detail}</p></div></div>)}<button onClick={() => { setPanel(null); navigate("/settings"); }} className="flex w-full items-center justify-center gap-2 bg-slate-800/60 py-3 text-sm font-medium text-blue-300 hover:bg-slate-800"><CheckCheck size={16}/>Manage notification settings</button></div>}
      {panel === "account" && <div className="absolute right-0 top-12 w-64 rounded-2xl border border-slate-700 bg-slate-900 p-3 shadow-2xl shadow-black/40"><div className="border-b border-slate-800 px-2 pb-3"><p className="font-semibold text-white">Security Admin</p><p className="mt-1 text-xs text-slate-500">admin@cybershield.ai</p></div><button onClick={() => { setPanel(null); navigate("/profile"); }} className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"><UserCircle size={17}/>My profile</button><button onClick={() => { setPanel(null); navigate("/settings"); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"><Settings size={17}/>Preferences</button></div>}
    </div>
  </header>;
}
export default Navbar;
