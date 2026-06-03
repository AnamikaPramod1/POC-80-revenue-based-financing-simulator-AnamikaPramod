from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import json
import asyncio

app = FastAPI(title="RBF Streaming Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "Streaming RBF Engine Running"}

def compute(revenue: float):
    growth_factor = 1.2 if revenue > 100000 else 1.8

    payback = max(6, int((500000 / revenue) * growth_factor * 12))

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

        # prevent unnecessary recompute spam
        if revenue == last_revenue:
            continue

        last_revenue = revenue

        result = compute(revenue)
        await websocket.send_text(json.dumps(result))