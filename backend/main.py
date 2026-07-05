from fastapi import FastAPI, WebSocket
import os
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
import json
from typing import Optional
try:
    import httpx
    HTTPX_AVAILABLE = True
except Exception:
    httpx = None
    HTTPX_AVAILABLE = False
    import logging
    logging.warning("httpx is not installed; external endpoints will be disabled until requirements are installed.")
from fastapi.responses import JSONResponse

app = FastAPI(title="RBF Streaming Engine")

# Load environment from .env (if present)
load_dotenv()

# External provider keys (optional)
WORLD_BANK_KEY = os.getenv("WORLD_BANK_KEY")
FRED_KEY = os.getenv("FRED_KEY")

app.add_middleware(
CORSMiddleware,
allow_origins=[
"http://localhost:3000"
],
allow_credentials=True,
allow_methods=["*"],
allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "Streaming RBF Engine Running"}

def compute(revenue: float):
    growth_factor = 1.2 if revenue > 100000 else 1.8

    payback = max(
        6,
        int((500000 / revenue) * growth_factor * 12)
    )

    investor_return = (
        1.8 if revenue > 300000 else
        1.6 if revenue > 150000 else
        1.4
    )

    risk = (
        "Low" if revenue > 300000 else
        "Medium" if revenue > 100000 else
        "High"
    )

    stage = (
        "Scale" if revenue > 300000 else
        "Growth" if revenue > 100000 else
        "Startup"
    )

    return {
        "revenue": revenue,
        "payback_months": payback,
        "investor_return": investor_return,
        "risk_score": risk,
        "stage": stage,
    }


@app.websocket("/ws/simulate")
async def simulate_stream(websocket: WebSocket):
    await websocket.accept()

    last_revenue = None

    while True:
        data = await websocket.receive_text()
        payload = json.loads(data)

        revenue = float(payload["revenue"])

        if revenue == last_revenue:
            continue

        last_revenue = revenue

        result = compute(revenue)

        await websocket.send_text(
            json.dumps(result)
        )


@app.get("/external/worldbank")
async def world_bank(country: str = "US", indicator: str = "NY.GDP.MKTP.CD"):
    """Proxy a simple World Bank indicator request. Returns the raw World Bank JSON."""
    url = f"https://api.worldbank.org/v2/country/{country}/indicator/{indicator}"
    params = {"format": "json"}
    # Some deployments may provide a key; include if present
    if WORLD_BANK_KEY:
        params["access_key"] = WORLD_BANK_KEY

    if not HTTPX_AVAILABLE:
        return JSONResponse({"error": "httpx not installed; install backend requirements."}, status_code=503)

    async with httpx.AsyncClient() as client:
        resp = await client.get(url, params=params, timeout=20.0)
        resp.raise_for_status()
        return resp.json()


@app.get("/external/fred")
async def fred(series_id: str, start_date: Optional[str] = None, end_date: Optional[str] = None):
    """Proxy a simple FRED series observations request. Requires `FRED_KEY` in .env for production use."""
    if not FRED_KEY:
        # Allow local testing but warn consumer
        # We'll still try to call if the user provided unauthenticated access (unlikely)
        pass

    url = "https://api.stlouisfed.org/fred/series/observations"
    params = {
        "series_id": series_id,
        "api_key": FRED_KEY or "",
        "file_type": "json",
    }
    if start_date:
        params["observation_start"] = start_date
    if end_date:
        params["observation_end"] = end_date

    if not HTTPX_AVAILABLE:
        return JSONResponse({"error": "httpx not installed; install backend requirements."}, status_code=503)

    async with httpx.AsyncClient() as client:
        resp = await client.get(url, params=params, timeout=20.0)
        resp.raise_for_status()
        return resp.json()
