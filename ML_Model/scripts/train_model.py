import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# Load cleaned dataset
df = pd.read_csv("../output/cleaned_dataset.csv")

# Features
X = df.drop("label", axis=1)

# Target
y = df["label"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("Dataset Split Successfully")

# Train Random Forest
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

print("Training Started...")

model.fit(X_train, y_train)

print("Training Completed")

# Prediction
y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("\nAccuracy :", accuracy)

print("\nClassification Report:\n")
print(classification_report(y_test, y_pred))

# Save model
joblib.dump(model, "../models/random_forest_model.pkl")

print("\nModel Saved Successfully")