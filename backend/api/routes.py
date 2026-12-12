import time
import traceback as _tb
from flask import Blueprint, request, jsonify, send_from_directory, current_app, send_file

from backend.app.config import Config
from backend.utils.validators import validate_patient_data, validate_pdf_file
from backend.utils.exceptions import ValidationError, PDFParsingError, PredictionError
from backend.utils.logger import get_logger
from backend.auth.decorators import login_required
from backend.services.private_history import history_service
from backend.services.notification_service import notification_service
from backend.services.pdf_export_service import pdf_export_service
from backend.services.simulation_service import simulation_service
from predict import predict_all
from backend.utils.pdf_parser import extract_with_gemini, extract_with_openrouter, extract_with_regex, sanity_check

logger = get_logger("api_routes")

# Blueprint for versioned API
api_bp = Blueprint('api_v1', __name__, url_prefix='/api/v1')
# Blueprint for root routes (index + backward compatibility)
root_bp = Blueprint('root', __name__)

_DEBUG = Config.MDRP_DEBUG

# ─────────────────────────────────────────────────────────────────────────────
# Root endpoints (Backward Compatibility)
# ─────────────────────────────────────────────────────────────────────────────

@root_bp.route("/")
def index():
    return send_from_directory(current_app.config['TEMPLATES_DIR'], "index.html")

@root_bp.route("/predict", methods=["POST"])
@login_required
def predict_legacy():
    return _predict_logic()

@root_bp.route("/parse-pdf", methods=["POST"])
@login_required
def parse_pdf_legacy():
    return _parse_pdf_logic()

@root_bp.route("/simulate", methods=["POST"])
@login_required
def simulate_legacy():
    return _simulate_logic()


# ─────────────────────────────────────────────────────────────────────────────
# V1 Endpoints
# ─────────────────────────────────────────────────────────────────────────────

@api_bp.route("/health", methods=["GET"])
def health_check():
    """
    Health check endpoint
    ---
    responses:
      200:
        description: Returns application health status
    """
    from backend.app.factory import app_state
    uptime_sec = time.time() - app_state["start_time"]
    
    return jsonify({
        "status": "healthy",
        "models_loaded": app_state["models_loaded"],
        "version": app_state["version"],
        "uptime": round(uptime_sec, 2)
    }), 200


@api_bp.route("/ready", methods=["GET"])
def readiness_check():
    """
    Readiness check endpoint
    ---
    responses:
      200:
        description: API is ready to serve predictions
      503:
        description: API is not ready (models failed to load)
    """
    from backend.app.factory import app_state
    if app_state["models_loaded"]:
        return jsonify({"status": "ready"}), 200
    else:
        return jsonify({"status": "not_ready", "reason": "models_not_loaded"}), 503


@api_bp.route("/predict", methods=["POST"])
@login_required
def predict_v1():
    """
    Predict multiple disease risks
    ---
    security:
      - BearerAuth: []
    parameters:
      - in: header
        name: Authorization
        type: string
        required: true
        description: Bearer token from Clerk (e.g., "Bearer <token>")
      - in: body
        name: body
        required: true
        description: Patient data features
    responses:
      200:
        description: Risk prediction successful
      400:
        description: Validation Error
      401:
        description: Unauthorized
      500:
        description: Internal Server Error
    """
    return _predict_logic()


@api_bp.route("/simulate", methods=["POST"])
@login_required
def simulate_v1():
    """
    Interactive What-If lifestyle risk reduction simulation
    """
    return _simulate_logic()


@api_bp.route("/parse-pdf", methods=["POST"])
@login_required
def parse_pdf_v1():
    """
    Extract lab values from PDF
    ---
    security:
      - BearerAuth: []
    parameters:
      - in: header
        name: Authorization
        type: string
        required: true
        description: Bearer token from Clerk (e.g., "Bearer <token>")
      - in: formData
        name: file
        type: file
        required: true
        description: Patient lab report PDF
    responses:
      200:
        description: Lab values extracted successfully
      400:
        description: Invalid PDF format
      401:
        description: Unauthorized
      500:
        description: Internal Server Error
    """
    return _parse_pdf_logic()


@api_bp.route("/history", methods=["DELETE"])
@login_required
def clear_history():
    from flask import g
    history_service.clear(g.user.user_id)
    return jsonify(success=True)


@api_bp.route("/history", methods=["GET"])
@login_required
def get_history_v1():
    """
    Get prediction history
    ---
    security:
      - BearerAuth: []
    parameters:
      - in: header
        name: Authorization
        type: string
        required: true
      - in: query
        name: skip
        type: integer
        required: false
        default: 0
      - in: query
        name: limit
        type: integer
        required: false
        default: 10
    responses:
      200:
        description: List of predictions
    """
    from flask import g
    user_id = g.user.user_id
    skip = request.args.get("skip", 0, type=int)
    limit = request.args.get("limit", 10, type=int)
    
    skip, limit = max(skip, 0), min(100, max(limit, 1))
    results, total = history_service.get_history(user_id, skip=skip, limit=limit)
            
    return jsonify({"items": results, "total": total, "skip": skip, "limit": limit}), 200


@api_bp.route("/history/<prediction_id>", methods=["GET"])
@login_required
def get_history_detail_v1(prediction_id):
    """
    Get prediction history details
    """
    from flask import g
    user_id = g.user.user_id
    
    result = history_service.get_history_detail(user_id, prediction_id)
    if not result:
        return jsonify({"error": "Not found"}), 404
        
    return jsonify(result), 200


@api_bp.route("/history/<prediction_id>", methods=["DELETE"])
@login_required
def delete_history_v1(prediction_id):
    """
    Delete prediction history
    """
    from flask import g
    user_id = g.user.user_id
    
    deleted = history_service.delete_history(user_id, prediction_id)
    if not deleted:
        return jsonify({"error": "Not found"}), 404
            
    return jsonify({"success": True}), 200


@api_bp.route("/history/<prediction_id>/export-pdf", methods=["GET"])
@login_required
def export_history_pdf_v1(prediction_id):
    """
    Generate and download clinical PDF report for a prediction record
    """
    from flask import g
    user_id = g.user.user_id
    
    detail = history_service.get_history_detail(user_id, prediction_id)
    if not detail:
        return jsonify({"error": "Prediction record not found"}), 404
        
    try:
        pdf_buffer = pdf_export_service.generate_prediction_pdf(detail)
        return send_file(
            pdf_buffer,
            mimetype="application/pdf",
            as_attachment=True,
            download_name=f"MDRP_Medical_Report_{prediction_id[:8]}.pdf"
        )
    except Exception as e:
        logger.exception(f"Failed to generate PDF for {prediction_id}: {e}")
        return jsonify({"error": "Failed to generate PDF report"}), 500


@api_bp.route("/notifications", methods=["GET"])
@login_required
def get_notifications_v1():
    """
    Get in-app notifications and unread count for current user
    """
    from flask import g
    user_id = g.user.user_id
    unread_only = request.args.get("unread_only", "false").lower() == "true"
    limit = request.args.get("limit", 20, type=int)

    items, unread_count = notification_service.get_user_notifications(user_id, unread_only=unread_only, limit=limit)
    return jsonify({
        "items": items,
        "unread_count": unread_count,
        "total": len(items)
    }), 200


@api_bp.route("/notifications/<notification_id>/read", methods=["POST"])
@login_required
def mark_notification_read_v1(notification_id):
    """
    Mark specific notification as read
    """
    from flask import g
    user_id = g.user.user_id
    success = notification_service.mark_as_read(user_id, notification_id)
    return jsonify({"success": success}), 200 if success else 404


@api_bp.route("/notifications/read-all", methods=["POST"])
@login_required
def mark_all_notifications_read_v1():
    """
    Mark all notifications as read for current user
    """
    from flask import g
    user_id = g.user.user_id
    count = notification_service.mark_all_as_read(user_id)
    return jsonify({"success": True, "updated_count": count}), 200


@api_bp.route("/logs", methods=["POST"])
@login_required
def receive_frontend_logs():
    return "", 204


def _predict_logic():
    try:
        data = request.get_json(force=True, silent=True)
        if data is None:
            raise ValidationError("request", "No JSON body received or invalid JSON.")

        # Validate input with our centralized validators
        patient_data = validate_patient_data(data)

        start_time = time.time()
        # Proceed to prediction orchestration
        results = predict_all(patient_data)
        
        from flask import g
        owner = g.user.user_id
        results["prediction_id"] = history_service.save_prediction_result(owner, results, patient_data)

        return jsonify({
            "success":          True,
            "heart":            results["heart"],
            "diabetes":         results["diabetes"],
            "kidney":           results["kidney"],
            "bmi_used":         results.get("bmi_used", patient_data.get("bmi")),
            "scores_detail":    results.get("scores_detail", {}),
            "health_condition": results.get("health_condition", {}),
            "used_defaults":    results.get("used_defaults", []),
            "explainability":   results.get("explainability", {}),
            "ai_suggestions":   results.get("ai_suggestions", {}),
            "prediction_id":    results.get("prediction_id"),
        })

    except ValidationError as e:
        return jsonify({
            "success": False,
            "error": {
                "type": "ValidationError",
                "field": e.field,
                "message": e.message
            }
        }), 400
    except PredictionError as e:
        logger.exception("Prediction error in /predict")
        return jsonify({
            "success": False,
            "error": {
                "type": "PredictionError",
                "message": str(e)
            }
        }), 500
    except Exception as exc:
        logger.error("Prediction or encrypted storage failed: %s", type(exc).__name__)
        resp = {"success": False, "error": {"type": "SystemError", "message": "Prediction could not be saved. Check server configuration."}}
        if current_app.config.get("MDRP_DEBUG"):
            resp["trace"] = _tb.format_exc()
        return jsonify(resp), 500


def _parse_pdf_logic():
    try:
        if "file" not in request.files:
            raise PDFParsingError("No file provided.")
            
        file = request.files["file"]
        validate_pdf_file(file)

        start_time = time.time()


        try:
            import pdfplumber
        except ImportError:
            return jsonify({"success": False,
                            "error": {"type": "ConfigurationError", "message": "pdfplumber not installed."}}), 500

        import io
        pdf_bytes = file.read(10 * 1024 * 1024 + 1)
        if len(pdf_bytes) > 10 * 1024 * 1024:
            raise PDFParsingError("PDF exceeds 10 MB.")
        try:
            with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
                if len(pdf.pages) > 20:
                    raise PDFParsingError("Use at most 20 pages.")
                raw_text = "\n".join(page.extract_text() or "" for page in pdf.pages)
        except PDFParsingError:
            raise
        except Exception as exc:
            raise PDFParsingError("Use a valid, unlocked PDF.") from exc
        if not raw_text.strip():
            raise PDFParsingError("No selectable text found. Scans require OCR.")
        if len(raw_text) > 50000:
            raise PDFParsingError("Use a shorter report.")

        cleaned = {}
        for method, key, extract in (
            ("gemini_ai", "GOOGLE_API_KEY", extract_with_gemini),
            ("openrouter", "OPENROUTER_API_KEY", extract_with_openrouter),
        ):
            if current_app.config.get(key):
                cleaned = sanity_check(extract(raw_text, current_app.config[key]))
                if cleaned:
                    break
        if not cleaned:
            method = "regex"
            cleaned = sanity_check(extract_with_regex(raw_text))
        if not cleaned:
            raise PDFParsingError("No supported measurements found. Enter values manually.")

        return jsonify({
            "success":    True,
            "extracted":  cleaned,
            "count":      len(cleaned),
            "all_fields": list(cleaned.keys()),
            "method":     method,
            "report_id":  None,
        })

    except PDFParsingError as e:
        return jsonify({
            "success": False,
            "error": {
                "type": "PDFParsingError",
                "message": str(e)
            }
        }), 400
    except Exception as exc:
        logger.exception("Error in /parse-pdf")
        resp = {"success": False, "error": {"type": "SystemError", "message": f"PDF parse failed: {exc}"}}
        if current_app.config.get("MDRP_DEBUG"):
            resp["trace"] = _tb.format_exc()
        return jsonify(resp), 500


def _simulate_logic():
    try:
        data = request.get_json(force=True, silent=True)
        if not data:
            raise ValidationError("request", "No JSON body received.")

        base_inputs = data.get("base_inputs") or data.get("inputs") or {}
        modifications = data.get("modifications") or {}
        base_results = data.get("base_results") or data.get("results")

        if not base_inputs:
            raise ValidationError("base_inputs", "Baseline patient inputs required for simulation.")

        # Clean baseline inputs with standard validator
        validated_base = validate_patient_data(base_inputs)

        sim_result = simulation_service.simulate_risk_reduction(
            base_inputs=validated_base,
            modifications=modifications,
            base_results=base_results
        )

        return jsonify(sim_result), 200

    except ValidationError as e:
        return jsonify({
            "success": False,
            "error": {
                "type": "ValidationError",
                "field": e.field,
                "message": e.message
            }
        }), 400
    except Exception as exc:
        logger.exception("Error in /simulate")
        return jsonify({
            "success": False,
            "error": {
                "type": "SimulationError",
                "message": str(exc)
            }
        }), 500
