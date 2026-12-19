from flask import Flask, jsonify
from flask_cors import CORS
from datetime import datetime
import psutil
import socket

from predict import predict_bp
from predict_csv import predict_csv_bp
from report import report_bp

app = Flask(__name__)
CORS(app)

# Register Blueprints
app.register_blueprint(predict_bp)
app.register_blueprint(predict_csv_bp)
app.register_blueprint(report_bp)

@app.route("/")
def home():
    return {
        "project": "CyberShield AI",
        "status": "Backend Running",
        "version": "1.0.0"
    }

@app.route("/health")
def health():
    return jsonify({"status": "healthy", "models": "loaded"})

@app.route("/connections")
def live_connections():
    common_ports = {22, 53, 80, 123, 443, 465, 587, 993, 995, 3306, 5432, 8080, 8443}
    connections = []
    for connection in psutil.net_connections(kind="inet"):
        if not connection.raddr or connection.status not in {"ESTABLISHED", "SYN_SENT", "CLOSE_WAIT"}:
            continue
        remote_ip, remote_port = connection.raddr
        local_ip, local_port = connection.laddr if connection.laddr else ("", 0)
        try:
            process = psutil.Process(connection.pid).name() if connection.pid else "Unknown"
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            process = "Unknown"
        risk = "Review" if remote_port not in common_ports else "Normal"
        connections.append({
            "protocol": "TCP" if connection.type == socket.SOCK_STREAM else "UDP",
            "local_address": f"{local_ip}:{local_port}",
            "remote_address": f"{remote_ip}:{remote_port}",
            "state": connection.status,
            "process": process,
            "risk": risk,
        })
    connections.sort(key=lambda item: (item["risk"] != "Review", item["remote_address"]))
    return jsonify({"connections": connections, "count": len(connections), "checked_at": datetime.now().astimezone().isoformat()})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
