import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  ShieldAlert,
  FileText,
  History,
  Settings,
  LogOut,
  Shield,
  X,
} from "lucide-react";

function Sidebar({ open, onClose }) {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={22} />,
    },
    {
      name: "Monitoring",
      path: "/monitoring",
      icon: <Activity size={22} />,
    },
    {
      name: "Threat Analysis",
      path: "/threat-analysis",
      icon: <ShieldAlert size={22} />,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <FileText size={22} />,
    },
    {
      name: "History",
      path: "/history",
      icon: <History size={22} />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <Settings size={22} />,
    },
  ];

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      <button aria-label="Close navigation menu" onClick={onClose} className={`fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-72 flex-col justify-between border-r border-slate-700/80 bg-[#0c1326] shadow-2xl shadow-black/40 transition-transform duration-300 lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:translate-x-0 lg:shadow-none ${open ? "translate-x-0" : "-translate-x-full"}`}>

      {/* Logo */}
      <div>
        <div className="flex items-center gap-3 border-b border-slate-700/80 px-5 py-5">

          <div className="bg-blue-600 p-3 rounded-xl">
            <Shield className="text-white" size={28} />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-white">
              CyberShield AI
            </h1>

            <p className="text-xs text-slate-400">
              Zero-Day Attack Detection
            </p>
          </div>
          <button aria-label="Close navigation" onClick={onClose} className="ml-auto rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"><X size={19} /></button>

        </div>

        {/* Navigation */}
        <nav className="mt-5 px-3">

          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-3 rounded-xl mb-1.5 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              {item.icon}

              <span className="font-medium">
                {item.name}
              </span>
            </NavLink>
          ))}

        </nav>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-700/70 p-3">

        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-3">

          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">
              System Status
            </span>

            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>

          <p className="text-xs text-green-400">
            All Services Running
          </p>

          <div className="mt-3 space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between">
              <span>Backend</span>
              <span className="text-green-400">Online</span>
            </div>

            <div className="flex justify-between">
              <span>AI Model</span>
              <span className="text-green-400">Loaded</span>
            </div>
          </div>

        </div>

        <button
          onClick={handleLogout}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-2.5 text-sm font-semibold transition hover:bg-red-700"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

      </aside>
    </>
  );
}

export default Sidebar;
