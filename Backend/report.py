from datetime import datetime
from io import BytesIO

from flask import Blueprint, jsonify, request, send_file
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.graphics.shapes import Drawing, String
from reportlab.graphics.charts.barcharts import VerticalBarChart

report_bp = Blueprint("report", __name__)


@report_bp.route("/generate-report", methods=["GET", "POST"])
def generate_report():
    payload = request.get_json(silent=True) or {}
    report_type = payload.get("type", "overview")
    if report_type not in {"overview", "csv", "live"}:
        return jsonify({"error": "Unknown report type."}), 400
    results = payload.get("results", [])
    if report_type in {"csv", "live"} and not isinstance(results, list):
        return jsonify({"error": "Report results must be a list."}), 400

    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=0.62 * inch, leftMargin=0.62 * inch,
                            topMargin=0.65 * inch, bottomMargin=0.65 * inch)
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name="Brand", parent=styles["Title"], textColor=colors.HexColor("#12315b"),
                              alignment=TA_CENTER, fontSize=24, spaceAfter=5))
    styles.add(ParagraphStyle(name="Subtle", parent=styles["Normal"], textColor=colors.HexColor("#52647a"),
                              leading=16))
    title = {"csv": "CSV Traffic Analysis", "live": "Live Traffic Inspection"}.get(report_type, "Security Operations Summary")
    story = [Paragraph("CYBERSHIELD AI", styles["Brand"]),
             Paragraph(title, ParagraphStyle("ReportTitle", parent=styles["Heading1"], textColor=colors.HexColor("#087e8b"))),
             Paragraph(f"Generated {datetime.now().astimezone().strftime('%B %d, %Y at %H:%M %Z')}", styles["Subtle"]),
             Spacer(1, 18)]

    if report_type in {"csv", "live"}:
        known = sum(row.get("Known_Attack", row.get("known_attack", 0)) == 1 for row in results if isinstance(row, dict))
        anomalies = sum(row.get("Zero_Day", row.get("zero_day", 1)) == -1 for row in results if isinstance(row, dict))
        count = len(results)
        cards = [["FLOWS ANALYSED", "KNOWN ATTACKS", "ANOMALIES"], [str(count), str(known), str(anomalies)]]
        summary = Table(cards, colWidths=[2.3 * inch] * 3, rowHeights=[24, 36])
        summary.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#edf4fa")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#52647a")), ("TEXTCOLOR", (0, 1), (-1, 1), colors.HexColor("#12315b")),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"), ("FONTNAME", (0, 1), (-1, 1), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, 0), 8), ("FONTSIZE", (0, 1), (-1, 1), 18),
            ("ALIGN", (0, 0), (-1, -1), "CENTER"), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#d6e1eb"))]))
        story.extend([summary, Spacer(1, 18)])
        chart = Drawing(450, 190)
        bar_chart = VerticalBarChart()
        bar_chart.x = 58
        bar_chart.y = 38
        bar_chart.width = 350
        bar_chart.height = 120
        bar_chart.data = ([known, anomalies], [max(count - known, 0), max(count - anomalies, 0)])
        bar_chart.categoryAxis.categoryNames = ["Known attack", "Zero-day anomaly"]
        bar_chart.categoryAxis.labels.fontName = "Helvetica"
        bar_chart.categoryAxis.labels.fontSize = 8
        bar_chart.valueAxis.valueMin = 0
        bar_chart.valueAxis.valueMax = max(1, count)
        bar_chart.valueAxis.valueStep = max(1, count // 5)
        bar_chart.valueAxis.labels.fontSize = 7
        bar_chart.bars[0].fillColor = colors.HexColor("#e45757")
        bar_chart.bars[1].fillColor = colors.HexColor("#28a887")
        bar_chart.barWidth = 42
        bar_chart.groupSpacing = 35
        chart.add(String(58, 174, "Detection overview", fontName="Helvetica-Bold", fontSize=12, fillColor=colors.HexColor("#12315b")))
        chart.add(bar_chart)
        chart.add(String(190, 8, "Red: detected     Green: normal", fontName="Helvetica", fontSize=8, fillColor=colors.HexColor("#52647a")))
        story.extend([chart, Spacer(1, 14)])
        if report_type == "live":
            connections = [connection for connection in payload.get("connections", []) if isinstance(connection, dict)]
            normal_tcp = sum(connection.get("risk") != "Review" and connection.get("protocol") == "TCP" for connection in connections)
            review_tcp = sum(connection.get("risk") == "Review" and connection.get("protocol") == "TCP" for connection in connections)
            normal_udp = sum(connection.get("risk") != "Review" and connection.get("protocol") == "UDP" for connection in connections)
            review_udp = sum(connection.get("risk") == "Review" and connection.get("protocol") == "UDP" for connection in connections)
            connection_chart = Drawing(450, 190)
            connection_bars = VerticalBarChart()
            connection_bars.x = 58
            connection_bars.y = 38
            connection_bars.width = 350
            connection_bars.height = 120
            connection_bars.data = ([normal_tcp, review_tcp], [normal_udp, review_udp])
            connection_bars.categoryAxis.categoryNames = ["Normal", "Review"]
            connection_bars.categoryAxis.labels.fontSize = 8
            connection_bars.valueAxis.valueMin = 0
            connection_bars.valueAxis.valueMax = max(1, len(connections))
            connection_bars.valueAxis.valueStep = max(1, len(connections) // 5)
            connection_bars.valueAxis.labels.fontSize = 7
            connection_bars.bars[0].fillColor = colors.HexColor("#168aad")
            connection_bars.bars[1].fillColor = colors.HexColor("#f4a261")
            connection_bars.barWidth = 42
            connection_bars.groupSpacing = 35
            connection_chart.add(String(58, 174, "Live connections by protocol and review flag", fontName="Helvetica-Bold", fontSize=12, fillColor=colors.HexColor("#12315b")))
            connection_chart.add(connection_bars)
            connection_chart.add(String(190, 8, "Blue: TCP     Orange: UDP", fontName="Helvetica", fontSize=8, fillColor=colors.HexColor("#52647a")))
            story.extend([connection_chart, Spacer(1, 14)])
        if report_type == "csv":
            cleaning = payload.get("cleaning") or {}
            story.append(Paragraph("Data preparation", styles["Heading2"]))
            details = [["Input rows", str(cleaning.get("input_rows", count))],
                       ["Rows analysed", str(cleaning.get("analysed_rows", count))],
                       ["Blank / duplicate rows removed", str(cleaning.get("duplicates_or_blank_rows_removed", 0))],
                       ["Invalid values filled", str(cleaning.get("invalid_values_filled", 0))],
                       ["Unknown categories", str(cleaning.get("unknown_categories_encoded", 0))]]
            table = Table(details, colWidths=[3.4 * inch, 3.5 * inch])
            table.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#f4f7fa")),
                ("TEXTCOLOR", (0, 0), (0, -1), colors.HexColor("#52647a")), ("GRID", (0, 0), (-1, -1), .35, colors.white),
                ("LEFTPADDING", (0, 0), (-1, -1), 9), ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7)]))
            story.extend([table, Spacer(1, 16)])
        story.append(Paragraph("Flow-by-flow detections", styles["Heading2"]))
        rows = [["Flow", "Known attack", "Zero-day anomaly"]]
        if report_type == "live":
            rows[0].append("Inspected at")
        detail_limit = len(results) if report_type == "live" else 500
        for index, row in enumerate(results[:detail_limit], 1):
            if isinstance(row, dict):
                detail = [str(index), "Detected" if row.get("Known_Attack", row.get("known_attack", 0)) == 1 else "Normal",
                          "Detected" if row.get("Zero_Day", row.get("zero_day", 1)) == -1 else "Normal"]
                if report_type == "live":
                    detail.append(str(row.get("inspected_at", "—")).replace("T", " ").replace("Z", " UTC"))
                rows.append(detail)
        if len(rows) == 1:
            rows.append(["—", "No results", "No results"])
        widths = [0.7 * inch, 2.4 * inch, 2.4 * inch, 1.4 * inch] if report_type == "live" else [1.0 * inch, 2.9 * inch, 3.0 * inch]
        table = Table(rows, repeatRows=1, colWidths=widths)
        table.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#12315b")),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white), ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f2f6fa")]),
            ("GRID", (0, 0), (-1, -1), .4, colors.HexColor("#dce5ed")),
            ("ALIGN", (0, 0), (0, -1), "CENTER"), ("LEFTPADDING", (0, 0), (-1, -1), 9),
            ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7)]))
        story.append(table)
        if report_type == "csv" and count > detail_limit:
            story.append(Spacer(1, 8))
            story.append(Paragraph(f"Showing the first {detail_limit:,} of {count:,} flows. Summary totals above include every analysed flow.", styles["Subtle"]))
        if report_type == "live":
            connections = payload.get("connections", [])
            checked_at = payload.get("connections_checked_at")
            story.extend([Spacer(1, 16), Paragraph("Active network connections", styles["Heading2"])])
            if checked_at:
                story.append(Paragraph(f"Latest operating-system scan: {str(checked_at).replace('T', ' ')}", styles["Subtle"]))
            connection_rows = [["Process", "Protocol", "Local endpoint", "Remote endpoint", "State", "Flag"]]
            for connection in connections[:300]:
                if isinstance(connection, dict):
                    connection_rows.append([str(connection.get("process", "Unknown"))[:28], str(connection.get("protocol", "")),
                        str(connection.get("local_address", ""))[:28], str(connection.get("remote_address", ""))[:28],
                        str(connection.get("state", "")), str(connection.get("risk", ""))])
            if len(connection_rows) == 1:
                connection_rows.append(["No active connections", "—", "—", "—", "—", "—"])
            connection_table = Table(connection_rows, repeatRows=1,
                colWidths=[1.05 * inch, .55 * inch, 1.45 * inch, 1.55 * inch, 1.1 * inch, .55 * inch])
            connection_table.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#087e8b")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white), ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 7), ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f2f6fa")]),
                ("GRID", (0, 0), (-1, -1), .35, colors.HexColor("#dce5ed")),
                ("LEFTPADDING", (0, 0), (-1, -1), 5), ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]))
            story.append(connection_table)
            if len(connections) > 300:
                story.append(Paragraph(f"Showing 300 of {len(connections)} connections from the latest scan.", styles["Subtle"]))
            story.append(Paragraph("Port flags are heuristic review indicators and do not confirm malicious activity.", styles["Subtle"]))
        if report_type == "csv" and payload.get("filename"):
            story.insert(3, Paragraph(f"Source file: {payload['filename']}", styles["Subtle"]))
    else:
        story.extend([Paragraph("Detection services", styles["Heading2"]),
                      Paragraph("Random Forest classifies known attack patterns. Isolation Forest flags unusual traffic for further investigation.", styles["BodyText"]),
                      Spacer(1, 12), Paragraph("Dataset: KDD Cup 99", styles["BodyText"]),
                      Paragraph("Report status: Generated successfully", styles["BodyText"])])

    story.extend([Spacer(1, 18), Paragraph("CyberShield AI  •  Network Threat Detection", styles["Subtle"])])
    doc.build(story)
    buffer.seek(0)
    return send_file(buffer, as_attachment=True, download_name=f"CyberShield-{report_type.title()}-Report.pdf", mimetype="application/pdf")
