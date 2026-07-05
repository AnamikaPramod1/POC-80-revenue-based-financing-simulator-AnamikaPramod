# 📊 Revenue-Based Financing Simulator

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-0ea5e9)
![Status](https://img.shields.io/badge/Status-Production--Style-green)

> **A VC-grade financial simulation engine that models Revenue-Based Financing vs Equity dilution in real time.**

Built as part of the **Infocreon Internship Program**.

---

## 🚀 Live Demo

>  https://poc-80-revenue-based-financing-simu.vercel.app/

---

## 💡 What This Project Does

This is not a dashboard — it is a **capital formation simulation system**.

It helps users understand:

- How startups repay investors using revenue
- How equity dilution compares to RBF financing
- How risk changes under real-world revenue stress
- How capital flows behave in early-stage companies

---

## 🧠 Core Innovation

Unlike static financial calculators, this system:

- Simulates dynamic revenue curves
- Adjusts investor returns in real time
- Models downside stress scenarios
- Visualizes capital control structures

---

## 📊 Key Modules

### 📈 Revenue Engine
Interactive revenue slider that drives the entire simulation model.

### 📉 Payback Curve
Real-time repayment visualization based on revenue performance.
### ⚖️ RBF vs Equity Engine
Compares:
- Ownership dilution
- Return multiples
- Control retention

### ⚠️ Stress Testing System
Simulates:
- Market slowdown (-20%)
- Crisis scenario (-50%)

### 🧠 Intelligence Layer
Explains:
- Who controls capital flow
If you see an error like `ModuleNotFoundError: No module named 'httpx'`, run `pip install -r backend/requirements.txt` again inside the backend virtual environment.
- Risk interpretation
- Investor insights

### 📦 Export System
Generate:
- JSON simulation report
- CSV investor summary

---

## 🧱 Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Recharts
- React Hooks Architecture

---

## 🏗️ System Architecture

UI Layer (React Components)
↓
Simulation Engine (Hooks)
↓
Revenue Model Generator
↓
Investor Metrics Layer
↓
Visualization (Charts + Tables)



---

## 📁 Project Structure

app/
page.tsx

components/
RevenueSlider.tsx
PaybackChart.tsx
Sidebar.tsx
StressTest.tsx
EquityComparison.tsx
ExportPanel.tsx
WhyThisMatters.tsx
WhoControlsRail.tsx

lib/
useCountUp.ts


---

## 📊 Financial Metrics Modeled

| Metric | Meaning |
|--------|--------|
| Revenue | Monthly input driver |
| Payback Period | Capital return timeline |
| Investor Return | Fixed multiple (1.5x–2.5x) |
| Risk Score | Revenue volatility indicator |

---

## 🎯 Why This Project Matters

Modern startups struggle with:

- Equity dilution too early
- Rigid debt financing structures
- Lack of flexible capital models

This simulator demonstrates **Revenue-Based Financing as a hybrid capital model**.

---

## 👤 Author

**Anamika Pramod**  
Infocreon Internship Program  
Fintech Simulation System Engineer  

---

## 🚀 Deployment

```bash
npm install
npm run dev
```

---

**Backend (Python)**

Add a local Python backend for the streaming simulation engine.

1. Create a virtual environment and install requirements:

```bash
python -m venv .venv
.
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
```

2. Copy `.env.example` to `.env` and fill in any provider keys if needed.

3. Run the backend (development):

```bash
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

The frontend reads `NEXT_PUBLIC_BACKEND_URL` from the environment — see `.env.example`.

Note: module import errors like "No module named 'backend'" occur when running the above command from inside the `backend` directory. Use one of the following depending on your current working directory:

- From the project root (recommended):

```bash
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

- From inside the `backend` directory:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Either approach will start the same ASGI app.
