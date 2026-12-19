from flask import Blueprint, request, jsonify
import pandas as pd
import joblib
from pathlib import Path
from preprocessing import prepare_traffic_dataframe

predict_csv_bp = Blueprint("predict_csv", __name__)

MODEL_DIR = Path(__file__).resolve().parent / "models"
rf_model = joblib.load(MODEL_DIR / "random_forest_model.pkl")
iso_model = joblib.load(MODEL_DIR / "isolation_forest_model.pkl")


@predict_csv_bp.route("/predict-csv", methods=["POST"])
def predict_csv():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    if not file.filename or not file.filename.lower().endswith(".csv"):
        return jsonify({"error": "Please upload a CSV file."}), 400

    try:
        # dtype=str preserves raw categorical values and lets the cleaner handle bad data.
        df = pd.read_csv(file, dtype=str)
        # A raw KDD file has no header; reload it with the first line included as data.
        if "duration" not in [str(column).strip().lower() for column in df.columns] and len(df.columns) in (41, 42, 43):
            file.stream.seek(0)
            df = pd.read_csv(file, dtype=str, header=None)
        if df.empty:
            return jsonify({"error": "The uploaded CSV is empty."}), 400
        clean_df, cleaning = prepare_traffic_dataframe(df)
        # The Random Forest outputs KDD label IDs; label 11 represents normal traffic.
        rf_predictions = (rf_model.predict(clean_df) != 11).astype(int)
        iso_predictions = iso_model.predict(clean_df)
    except (ValueError, pd.errors.ParserError, UnicodeDecodeError) as error:
        return jsonify({"error": f"Unable to analyse CSV: {error}"}), 400

    results = pd.DataFrame({"Known_Attack": rf_predictions, "Zero_Day": iso_predictions}).to_dict(orient="records")

    return jsonify({"count": len(results), "cleaning": cleaning, "results": results})
