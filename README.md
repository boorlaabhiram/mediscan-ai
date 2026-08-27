# 💊 MediScan AI — Medicine Recognition System

> **"Understand Your Medicine. Verify Before You Use."**

MediScan AI is a production-grade, multimodal pharmaceutical recognition and safety intelligence platform built with **React 19 + TypeScript + Vite** and powered by **Google Gemini 3.7 Flash** via **Vercel Serverless Functions**.

Users can upload or capture photos of medicine blister packs, carton boxes, prescription bottles, or packaging labels to receive instant, educational AI analysis with complete visual evidence breakdowns and physical verification checklists.

---

## 🏗️ System Architecture

```text
               MediScan AI Client
              (React + Vite + TS)
                      │
                      │ POST /api/recognize-medicine
                      │ (or GET /api/health)
                      ▼
        Vercel Serverless Functions
          (/api/*.ts Serverless)
                      │
                      │ GEMINI_API_KEY (Server-only secret)
                      ▼
         Google Gemini 3.7 Flash
         (@google/genai SDK Vision)
                      │
                      ▼
            Structured JSON Output
                      │
                      ▼
          Clinical Safety Dashboard
```

### Key Architectural Tenets
1. **Zero Browser Secrets**: `GEMINI_API_KEY` is strictly accessed server-side and never exposed to the client or browser bundle.
2. **Serverless Execution**: Built natively for Vercel Serverless Functions (`/api/recognize-medicine.ts` and `/api/health.ts`) with no persistent Express/Node.js server required.
3. **Clinical Safety Constraints**: Never provides diagnoses, never prescribes dosages or changes, never hallucinates unreadable packaging, and requires physical verification on all identifications.

---

## 📁 Project Structure

```text
/
├── api/
│   ├── recognize-medicine.ts     # Vercel Serverless Function for Gemini Multimodal AI
│   └── health.ts                 # Vercel Serverless Function for API Health Check
│
├── src/
│   ├── components/               # UI components (Header, Scanner, Results, Safety)
│   ├── data/                     # Sample medicine presets for testing
│   ├── services/
│   │   └── api.ts                # Frontend API client (/api/recognize-medicine, /api/health)
│   ├── types.ts                  # Shared TypeScript interfaces & schemas
│   ├── App.tsx                   # Main application entry component
│   ├── main.tsx                  # React DOM mount point
│   └── index.css                 # Global Tailwind CSS styles
│
├── public/                       # Static public assets
├── package.json                  # Scripts & dependencies (Vite + React)
├── tsconfig.json                 # TypeScript compiler configuration
├── vite.config.ts                # Vite config with dev serverless middleware
├── vercel.json                   # Vercel deployment configuration
├── .env.example                  # Environment variable reference
├── .gitignore                    # Git ignore file (excludes secrets & builds)
└── README.md                     # Documentation & setup guide
```

---

## 🚀 Deployment Guide (GitHub → Vercel)

### Step 1: Push Repository to GitHub
```bash
git init
git add .
git commit -m "feat: MediScan AI Vite + Vercel Serverless Functions"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mediscan-ai.git
git push -u origin main
```

### Step 2: Import into Vercel
1. Navigate to [vercel.com/new](https://vercel.com/new) and log in.
2. Select your `mediscan-ai` GitHub repository and click **Import**.
3. Vercel automatically detects the **Vite** framework preset.

### Step 3: Configure Environment Variables
In the **Environment Variables** section before deploying:
- Key: `GEMINI_API_KEY`
- Value: `YOUR_GOOGLE_GEMINI_API_KEY` (from [Google AI Studio](https://aistudio.google.com/))

### Step 4: Deploy & Verify
Click **Deploy**. Vercel will build the frontend into static assets and deploy `/api/health.ts` and `/api/recognize-medicine.ts` as serverless functions.

---

## 🧪 Testing the API Endpoints

### 1. Health Check Endpoint (`GET /api/health`)

Test URL:
```bash
curl -X GET https://YOUR-VERCEL-DOMAIN.vercel.app/api/health
```

Expected JSON Response:
```json
{
  "success": true,
  "service": "MediScan AI API",
  "status": "healthy"
}
```

### 2. Medicine Recognition Endpoint (`POST /api/recognize-medicine`)

Test Command:
```bash
curl -X POST https://YOUR-VERCEL-DOMAIN.vercel.app/api/recognize-medicine \
  -H "Content-Type: application/json" \
  -d '{
    "image": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
    "mimeType": "image/png"
  }'
```

Expected JSON Response Structure:
```json
{
  "success": true,
  "data": {
    "identified": true,
    "medicineName": "Example Medicine",
    "genericName": "Molecule Name",
    "brandName": "Trade Name",
    "strength": "500 mg",
    "dosageForm": "Tablet",
    "manufacturer": "Pharma Lab",
    "medicineCategory": "Analgesic / Antipyretic",
    "commonUses": ["Relief of mild to moderate pain", "Fever reduction"],
    "commonSideEffects": ["Nausea", "Allergic reaction (rare)"],
    "importantWarnings": ["Do not exceed maximum daily dose", "Consult doctor if symptoms persist"],
    "storageInformation": "Store below 25°C in a dry place away from direct sunlight",
    "prescriptionStatus": "OTC",
    "confidence": "high",
    "evidence": ["Foil strip printed with dosage strength", "Packaging batch seal"],
    "verificationRequired": true,
    "disclaimer": "AI-generated information should be verified by a qualified healthcare professional."
  }
}
```

---

## ⚠️ Medical Safety Disclaimer

**MediScan AI provides educational identification based on multimodal optical inspection and is NOT a substitute for professional clinical judgment.** Always verify medication details with the original doctor's prescription, pharmacy label, or a licensed healthcare provider before administration.
