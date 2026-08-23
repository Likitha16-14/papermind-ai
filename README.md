# PaperMind AI

Full-stack AI research paper discovery application. It searches real metadata from OpenAlex, Semantic Scholar, arXiv, Crossref, and IEEE when configured; results are normalized and ranked locally, with optional OpenRouter/OpenAI analysis through the backend.

## Requirements
Node.js 18+, MongoDB (local or Atlas), and optionally OpenRouter/OpenAI plus IEEE/Semantic Scholar API keys.

## Setup
```powershell
npm install
npm --prefix backend install
npm --prefix frontend install
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```
Set `MONGODB_URI`, `JWT_SECRET`, and optional AI/API keys in `backend/.env`. Then run:
```powershell
npm run dev
```
Open http://localhost:5173. Backend health: http://localhost:5000/api/health.

## Architecture
`frontend/` is React + Vite + Tailwind. `backend/` is Express + MongoDB/Mongoose. Auth uses bcrypt/JWT; private keys never enter Vite variables.

## API
Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile`.
Search: `POST /api/search`, `GET /api/search/history`, `GET /api/search/:id`, `DELETE /api/search/:id`.
Papers: `GET /api/papers/:id`, `POST /api/papers/save`, `GET /api/papers/saved`, `DELETE /api/papers/saved/:id`, `POST /api/papers/summarize`, `POST /api/papers/research-gap`, `POST /api/papers/compare`.
AI: `POST /api/ai/chat`.

AI endpoints explicitly label metadata-only fallbacks when no provider key is configured. Search continues if an individual source fails; it never substitutes fake papers.
