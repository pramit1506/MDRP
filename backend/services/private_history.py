import hmac
import json
import os
from datetime import datetime, timezone
from uuid import uuid4

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from flask import current_app

from backend.database import get_db_session
from backend.database.models.private_history import PrivateHistory
from backend.utils.serialization import NumpyEncoder


class PrivateHistoryService:
    def _keys(self, user):
        master = bytes.fromhex(current_app.config["HISTORY_KEY"])
        owner = hmac.digest(master, b"owner:v1:" + user.encode(), "sha256").hex()
        key = hmac.digest(master, b"history:v1:" + user.encode(), "sha256")
        return owner, AESGCM(key)

    def _decrypt(self, cipher, row):
        data = row.ciphertext
        return json.loads(cipher.decrypt(data[:12], data[12:], row.id.encode()))

    def save_prediction_result(self, owner, result, inputs):
        tag, cipher = self._keys(owner)
        key = str(uuid4())
        detail = {k: result.get(k, {}) for k in (
            "health_condition", "scores_detail", "clinical_scores",
            "explainability", "ai_suggestions")}
        detail.update({f"{k}_risk": result[k] for k in ("heart", "kidney", "diabetes")})
        detail.update(id=key, inputs_used=inputs, used_defaults=result.get("used_defaults", []),
                      created_at=datetime.now(timezone.utc).isoformat())
        nonce = os.urandom(12)
        payload = json.dumps(detail, cls=NumpyEncoder).encode()
        encrypted = nonce + cipher.encrypt(nonce, payload, key.encode())
        with get_db_session() as db:
            db.add(PrivateHistory(id=key, owner=tag, ciphertext=encrypted))
        return key

    def get_history(self, owner, skip=0, limit=10):
        tag, cipher = self._keys(owner)
        fields = ("id", "created_at", "heart_risk", "kidney_risk", "diabetes_risk", "health_condition")
        with get_db_session() as db:
            query = db.query(PrivateHistory).filter_by(owner=tag)
            total = query.count()
            rows = query.order_by(PrivateHistory.sequence.desc()).offset(skip).limit(limit)
            items = []
            for row in rows:
                detail = self._decrypt(cipher, row)
                items.append({k: detail[k] for k in fields})
            return items, total

    def get_history_detail(self, owner, key):
        tag, cipher = self._keys(owner)
        with get_db_session() as db:
            row = db.query(PrivateHistory).filter_by(owner=tag, id=key).first()
            return self._decrypt(cipher, row) if row else None

    def delete_history(self, owner, key):
        tag, _ = self._keys(owner)
        with get_db_session() as db:
            return bool(db.query(PrivateHistory).filter_by(owner=tag, id=key).delete())

    def clear(self, owner):
        tag, _ = self._keys(owner)
        with get_db_session() as db:
            db.query(PrivateHistory).filter_by(owner=tag).delete()


history_service = PrivateHistoryService()
