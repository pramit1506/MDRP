import pytest
from backend.auth.user_context import CurrentUser
from reportlab.pdfgen.canvas import Canvas
import io

@pytest.fixture(autouse=True)
def signed_in(client, monkeypatch):
    monkeypatch.setattr("backend.auth.middleware.ClerkAuthService.verify_token",
                        lambda token: CurrentUser("demo", "session"))
    client.environ_base["HTTP_AUTHORIZATION"] = "Bearer demo"


def test_guest_upload_denied(client):
    client.environ_base.pop("HTTP_AUTHORIZATION")
    assert client.post("/parse-pdf").status_code == 401


def test_predict_route_success(client, sample_patient_data):
    response = client.post("/predict", json=sample_patient_data)
    assert response.status_code == 200
    
    data = response.get_json()
    assert data["success"] is True
    assert "heart" in data
    assert "diabetes" in data
    assert "kidney" in data
    assert "scores_detail" in data
    assert "health_condition" in data

def test_predict_route_missing_body(client):
    response = client.post("/predict")
    assert response.status_code == 400
    data = response.get_json()
    assert data["success"] is False
    assert data["error"]["type"] == "ValidationError"
    assert data["error"]["field"] == "request"

def test_predict_route_validation_error(client, sample_patient_data):
    invalid_data = sample_patient_data.copy()
    invalid_data["age"] = -5 # Invalid age
    
    response = client.post("/predict", json=invalid_data)
    assert response.status_code == 400
    data = response.get_json()
    assert data["success"] is False
    assert data["error"]["type"] == "ValidationError"
    assert data["error"]["field"] == "age"

@pytest.mark.parametrize("fallback,method", [({"age": 45}, "openrouter"), ({}, "regex")])
def test_parse_pdf_success(client, monkeypatch, fallback, method):
    client.application.config["OPENROUTER_API_KEY"] = "mock"
    monkeypatch.setattr("backend.api.routes.extract_with_gemini", lambda *_: {"age": -1})
    monkeypatch.setattr("backend.api.routes.extract_with_openrouter", lambda *_: fallback)
    stream = io.BytesIO()
    pdf = Canvas(stream)
    pdf.drawString(80, 700, "Age: 45")
    pdf.save()
    stream.seek(0)
    response = client.post("/api/v1/parse-pdf", data={"file": (stream, "demo.pdf")})
    assert response.status_code == 200
    assert response.json["method"] == method
    assert response.json["extracted"]["age"] == 45
    assert response.json["report_id"] is None


def test_parse_pdf_no_file(client):
    response = client.post("/parse-pdf")
    assert response.status_code == 400
    data = response.get_json()
    assert data["success"] is False
    assert data["error"]["type"] == "PDFParsingError"

def test_parse_pdf_invalid_file(client):
    response = client.post("/parse-pdf", data={
        "file": (io.BytesIO(b"image data"), "test.jpg")
    })
    assert response.status_code == 400
    data = response.get_json()
    assert data["error"]["message"] == "Only PDF files are accepted."
