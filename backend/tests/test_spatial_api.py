import pytest
from fastapi.testclient import TestClient
from backend.main import app, init_db
from backend.database import fetch_chunks_for_tenant

client = TestClient(app)

def setup_module(module):
    init_db()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "connected"

def test_tenant_query_retrieval():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "parsewave_rl_core",
        "query": "Enterprise Agentic AI & RAG Architecture"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "parsewave_rl_core"
    assert "synthesized_answer" in data
    assert len(data["citations"]) > 0
    assert 0.0 <= data["semantic_score"] <= 1.0

def test_tenant_isolation():
    # Query for parsewave_rl_core
    resp_mash = client.post("/v1/retrieve", json={
        "tenant_id": "parsewave_rl_core",
        "query": "Vector Knowledge Index"
    })
    assert resp_mash.status_code == 200
    data_mash = resp_mash.json()
    assert data_mash["resolved_tenant"] == "parsewave_rl_core"
    assert len(data_mash["citations"]) > 0

    # Query for unknown tenant falls back to parsewave_rl_core securely
    resp_fallback = client.post("/v1/retrieve", json={
        "tenant_id": "unknown_tenant",
        "query": "Parsewave.ai RL Studio"
    })
    assert resp_fallback.status_code == 200
    data_fallback = resp_fallback.json()
    assert data_fallback["resolved_tenant"] == "parsewave_rl_core"
    assert len(data_fallback["citations"]) > 0

def test_pydantic_validation_error():
    # Missing query should fail validation (HTTP 422)
    response = client.post("/v1/retrieve", json={
        "tenant_id": "mashvera"
    })
    assert response.status_code == 422

def test_tenant_auto_fallback():
    # If tenant_id is omitted or empty, defaults to parsewave_rl_core
    response = client.post("/v1/retrieve", json={
        "query": "latency guardrails"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "parsewave_rl_core"

def test_dynamic_chart_data_market():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "mashvera",
        "query": "UAE AI Market CAGR 2024-2036 trajectory"
    })
    assert response.status_code == 200
    data = response.json()
    assert "chart_data" in data
    assert data["chart_data"]["type"] == "line"
    assert len(data["chart_data"]["labels"]) > 0
    assert len(data["chart_data"]["datasets"]) > 0

def test_dynamic_chart_data_competitor():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "mashvera",
        "query": "Competitor Headcount & Agility comparison"
    })
    assert response.status_code == 200
    data = response.json()
    assert "chart_data" in data
    assert data["chart_data"]["type"] == "bar"
    assert "MASHVERA" in data["chart_data"]["labels"]

