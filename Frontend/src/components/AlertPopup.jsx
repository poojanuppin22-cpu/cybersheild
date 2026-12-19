import { TriangleAlert } from "lucide-react";

function AlertPopup() {
  const alerts = [
    {
      ip: "192.168.1.20",
      severity: "High",
      attack: "DDoS Attack",
    },
    {
      ip: "10.0.0.15",
      severity: "Medium",
      attack: "Port Scanning",
    },
    {
      ip: "172.16.0.8",
      severity: "Low",
      attack: "Suspicious Login",
    },
  ];

  return (
    <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-slate-950/20">
      <h2 className="mb-5 text-lg font-semibold">
        Recent Alerts
      </h2>

      <div className="space-y-4">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-800/70 p-3"
          >
            <div>
              <p className="font-semibold">{alert.attack}</p>
              <p className="text-gray-400 text-sm">{alert.ip}</p>
            </div>

            <div className="flex items-center gap-2">
              <TriangleAlert className="text-red-400" />
              <span className="text-red-400 font-semibold">
                {alert.severity}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AlertPopup;
