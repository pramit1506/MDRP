"""
plot_confusion_matrices.py
==========================
Generates a PNG of confusion matrices for all trained ensemble models.

Uses the identical evaluation protocol as evaluate_models.py:
- Models loaded from models/*.pkl
- Held-out 20% split (random_state=42, stratified) to avoid train-set leakage
- Same target columns: heart→target, diabetes→outcome,
  kidney→classification, health markers→condition_label

Output: models/confusion_matrices.png
"""
import os, sys, joblib
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../../')))

import numpy as np
import matplotlib
matplotlib.use("Agg")          # headless – safe on Windows / servers
import matplotlib.pyplot as plt
from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay, accuracy_score
from sklearn.model_selection import train_test_split
from ml_pipeline.preprocessing.feature_engineering import load_features
from backend.utils.logger import get_logger

logger = get_logger("plot_confusion_matrices")


def main():
    tasks = [
        ("models/heart_model.pkl",    "data/processed/heart_processed.csv",    "target",           "Heart Disease"),
        ("models/diabetes_model.pkl", "data/processed/diabetes_processed.csv", "outcome",          "Diabetes"),
        ("models/kidney_model.pkl",   "data/processed/kidney_processed.csv",   "classification",   "Kidney Disease"),
        ("models/hm_model.pkl",       "data/processed/hm_processed.csv",       "condition_label",  "Health Markers (Multiclass)"),
    ]

    cmap = {"Heart Disease": "Blues", "Diabetes": "Oranges",
            "Kidney Disease": "Greens", "Health Markers (Multiclass)": "Purples"}

    fig, axes = plt.subplots(2, 2, figsize=(13, 11))
    fig.suptitle("Confusion Matrices — Multi-Disease Ensemble Models (held-out 20% test split)",
                 fontsize=14, fontweight="bold")

    for ax, (model_path, data_path, target, label) in zip(axes.ravel(), tasks):
        model = joblib.load(model_path)
        X, y = load_features(data_path, target)

        _, X_test, _, y_test = train_test_split(
            X, y, test_size=0.2, random_state=42,
            stratify=y if y.nunique() <= 20 else None,
        )

        preds = model.predict(X_test)
        cm = confusion_matrix(y_test, preds)
        acc = accuracy_score(y_test, preds)

        disp = ConfusionMatrixDisplay(cm)
        ax.set_title(f"{label}\nA = {len(y_test)} rows  •  Accuracy = {acc:.2%}", fontsize=11)
        disp.plot(ax=ax, cmap=cmap[label], colorbar=False, values_format="d")
        ax.set_xlabel("Predicted label")
        ax.set_ylabel("True label")
        logger.info(f"{label}: confusion matrix\n{cm}  accuracy={acc:.4f}")

    plt.tight_layout(rect=(0, 0, 1, 0.97))
    out = os.path.join("models", "confusion_matrices.png")
    plt.savefig(out, dpi=150)
    logger.info(f"Confusion matrices saved to {out}")


if __name__ == "__main__":
    main()
