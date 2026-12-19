from flask import Blueprint, request, jsonify
import joblib
import pandas as pd
from pathlib import Path
from preprocessing import prepare_traffic_dataframe

predict_bp = Blueprint("predict", __name__)

MODEL_DIR = Path(__file__).resolve().parent / "models"
rf_model = joblib.load(MODEL_DIR / "random_forest_model.pkl")
iso_model = joblib.load(MODEL_DIR / "isolation_forest_model.pkl")


@predict_bp.route("/predict", methods=["POST"])
def predict():

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be a JSON object."}), 400

    try:
        df, cleaning = prepare_traffic_dataframe(pd.DataFrame([data]))
        # The classifier was trained on encoded KDD labels; normal traffic is label 11.
        known_attack = int(rf_model.predict(df)[0] != 11)
        zero_day = iso_model.predict(df)[0]
    except (ValueError, KeyError) as error:
        return jsonify({"error": f"Invalid traffic features: {error}"}), 400

    return jsonify({
        "known_attack": known_attack,
        "zero_day": int(zero_day),
        "cleaning": cleaning,
    })
