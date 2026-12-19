# CyberShield AI

CyberShield AI is a full-stack cybersecurity major project that combines a React security operations dashboard with Flask-based machine-learning prediction APIs.

## Features

- Random Forest known-attack classification
- Isolation Forest zero-day anomaly detection
- Single network-flow and CSV batch analysis
- Dashboard analytics, threat history, and settings
- Downloadable PDF project report

## Project structure

```text
Frontend/       React + Vite dashboard
Backend/        Flask API and trained model files
ML_Model/       Dataset, training scripts, and source models
```

## Run locally (Windows PowerShell)

Open two PowerShell terminals.

### Terminal 1 — backend

```powershell
cd C:\Major_Project\Backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

The API will be available at `http://127.0.0.1:5000`. Verify it by opening `http://127.0.0.1:5000/health`.

> The repository's old `Backend\venv` references a removed Python installation. Create the new `.venv` shown above instead of using it.

### Terminal 2 — frontend

```powershell
cd C:\Major_Project\Frontend
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The demo login accepts any valid email and password and then opens the dashboard.

## CSV format

The CSV upload must contain the same 41 numeric feature columns used by the KDD-trained models. A compatible cleaned dataset is available at `ML_Model\output\cleaned_dataset.csv`.

## Presentation flow

1. Sign in and introduce the dashboard metrics.
2. Open **Monitoring** and run the sample traffic analysis.
3. Upload rows from the cleaned dataset to demonstrate batch detection.
4. Use **Threat Analysis** to explain signature versus anomaly detection.
5. Open **Reports** and download the generated PDF.
