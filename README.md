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

## Deployment
The frontend is configured for Vercel in `frontend/`; the backend has a Render Blueprint in `render.yaml`.

1. Create a MongoDB Atlas database and copy its connection string.
2. In Vercel, import the repository with the root directory set to `frontend` and deploy once to get the site URL.
3. In Render, create a Blueprint from this repository and provide `MONGODB_URI` and the Vercel site URL when prompted. Render generates `JWT_SECRET`.
4. Set Vercel's `VITE_API_URL` to `https://<your-render-service>.onrender.com/api` and redeploy the frontend.

Optional AI and academic-source API keys can be added to the Render service environment later. Do not put backend secrets in Vercel variables or commit them to the repository.
