# PatientDesk

A patient intake and management portal with AI-powered intake summaries.

## Part 1 — Fullstack Setup

### 1. Database

```bash
psql -U postgres -c "CREATE DATABASE PatientDeskDB;"
psql -U postgres -d PatientDeskDB -f backend/db/seed.sql
```

### 2. Backend

```bash
cd backend
npm install
```

Edit `backend/.env`:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=PatientDeskDB
DB_USER=postgres
DB_PASSWORD=yourpassword
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend:

```bash
npm run dev
```

Runs on http://localhost:5000

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on http://localhost:5173

## Part 2 — AI Integration

### 1. Get a Gemini API Key

1. Go to https://aistudio.google.com
2. Sign in with any Google account (no credit card needed)
3. Click "Get API key"
4. Copy your key and paste it into `backend/.env` as `GEMINI_API_KEY`

### 2. How It Works

- Go to any patient detail page
- Click "Generate AI Summary" button
- The backend calls Gemini API with the patient's reason for visit and age
- Gemini returns a structured assessment with 4 fields:
  - **Urgency Level**: Low / Medium / High
  - **Suggested Department**: Which specialist to see
  - **Key Concerns**: 2-3 things to watch
  - **Recommended Action**: What the clinic should do next

The response is displayed in a clean box on the page.

## Environment Variables

Required variables (copy from `.env.example`):

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=PatientDeskDB
DB_USER=postgres
DB_PASSWORD=yourpassword
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
```

## Architecture

- **Backend**: Node.js/Express with PostgreSQL
- **Frontend**: React with React Router
- **AI**: Google Gemini 2.5 Flash API

## Notes

- The AI prompt is designed to always return consistent JSON output
- API key is stored server-side only, never exposed to frontend
- All endpoints have proper error handling and validation