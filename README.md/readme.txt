# Parkinson Spiral Detection (Deep Learning)

A web app that uploads a spiral drawing and predicts Parkinson’s risk using a deep‑learning model.

## Features

- 🖼️ Upload spiral‑drawing images.
- 🧠 CNN model trained on spiral‑drawing dataset.
- 🌐 Web UI with creative design.

## Structure

- `frontend/` – creative HTML/CSS/JS frontend.
- `backend/` – Flask API for predictions.
- `models/` – trained model (`model.h5`).
- `data/` – dataset info.

## How to run

1. Install backend dependencies:
   ```bash
   cd backend
   pip install -r requirements.txt
