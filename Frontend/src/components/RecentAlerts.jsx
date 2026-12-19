import {
  ShieldAlert,
  ShieldCheck,
  Bug,
} from "lucide-react";

function RecentAlerts() {
  const alerts = [
    {
      id: 1,
      type: "DDoS Attack",
      severity: "High",
      status: "Blocked",
      icon: <ShieldAlert className="text-red-500" />,
    },
    {
      id: 2,
      type: "SQL Injection",
      severity: "Medium",
      status: "Detected",
      icon: <Bug className="text-yellow-400" />,
    },
    {
      id: 3,
      type: "Normal Traffic",
      severity: "Safe",
      status: "Allowed",
      icon: <ShieldCheck className="text-green-500" />,
    },
    {
      id: 4,
      type: "Zero-Day Activity",
      severity: "Critical",
      status: "Investigating",
      icon: <ShieldAlert className="text-orange-500" />,
    },
  ];

  return (
    <div className="bg-[#111827] rounded-2xl border border-gray-800 p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-6">
        Recent Security Alerts
      </h2>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex justify-between items-center bg-[#1F2937] p-4 rounded-xl"
          >
            <div className="flex items-center gap-4">
              {alert.icon}

              <div>
                <h3 className="text-white font-semibold">
                  {alert.type}
                </h3>

                <p className="text-gray-400 text-sm">
                  Severity : {alert.severity}
                </p>
              </div>
            </div>

            <span className="text-cyan-400 font-semibold">
              {alert.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentAlerts;