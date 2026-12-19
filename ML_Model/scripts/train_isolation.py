import pandas as pd
import joblib

from sklearn.ensemble import IsolationForest

# Load cleaned dataset
df = pd.read_csv("../output/cleaned_dataset.csv")

# Remove label column
X = df.drop("label", axis=1)

print("Training Isolation Forest...")

model = IsolationForest(
    n_estimators=100,
    contamination=0.02,
    random_state=42
)

model.fit(X)

print("Training Completed")

joblib.dump(model, "../models/isolation_forest_model.pkl")

print("Isolation Forest Model Saved")