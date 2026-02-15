# PromptForge — AI-Powered Prompt Generation Platform

An intelligent prompt engineering tool that generates high-quality, structured prompts for ChatGPT, Claude, Gemini, and more.

## Tech Stack

| Layer     | Technology                                      |
| --------- | ----------------------------------------------- |
| Frontend  | React 18, Vite, Tailwind CSS, Axios, React Router |
| Backend   | Node.js, Express, MongoDB (Mongoose)            |
| Auth      | JWT + bcrypt                                    |
| AI        | OpenAI API (with template fallback)             |

## Features

- **Prompt Builder** — Goal, target AI, tone, output format, constraints
- **AI Enhancement Engine** — Auto-adds role instructions, structure, formatting rules
- **Advanced Mode** — Few-shot examples, chain-of-thought, system/user separation
- **Prompt History** — Save, edit, delete, copy-to-clipboard
- **Dark Mode** — Toggle with localStorage persistence
- **JWT Authentication** — Register / Login / Protected routes
- **Rate Limiting** — Express-rate-limit on all API endpoints
- **Responsive Design** — Mobile-first with glassmorphism navbar

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- OpenAI API key *(optional — falls back to template engine)*

### 1. Clone & setup environment

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your MONGO_URI, JWT_SECRET, OPENAI_API_KEY
```

### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Run locally

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## API Routes

| Method | Route                   | Auth | Description            |
| ------ | ----------------------- | ---- | ---------------------- |
| POST   | /api/auth/register      | No   | Register new user      |
| POST   | /api/auth/login         | No   | Login                  |
| GET    | /api/auth/me            | Yes  | Get current user       |
| POST   | /api/prompts/generate   | Yes  | Generate a new prompt  |
| GET    | /api/prompts            | Yes  | Get all user prompts   |
| GET    | /api/prompts/:id        | Yes  | Get single prompt      |
| PUT    | /api/prompts/:id        | Yes  | Update prompt          |
| DELETE | /api/prompts/:id        | Yes  | Delete prompt          |

## Deployment

### Frontend → Vercel

1. Push repo to GitHub
2. Import in [vercel.com](https://vercel.com)
3. Set root directory to `frontend`
4. Add env var: `VITE_API_URL=https://your-backend.onrender.com/api`

### Backend → Render

1. Create a new Web Service on [render.com](https://render.com)
2. Set root directory to `backend`
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add env vars: `MONGO_URI`, `JWT_SECRET`, `OPENAI_API_KEY`, `FRONTEND_URL`, `NODE_ENV=production`

## Folder Structure

```
Promptz/
├── backend/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── controllers/promptController.js
│   ├── middleware/auth.js
│   ├── middleware/errorHandler.js
│   ├── models/User.js
│   ├── models/Prompt.js
│   ├── routes/authRoutes.js
│   ├── routes/promptRoutes.js
│   ├── services/openaiService.js
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/Navbar.jsx
│   │   ├── components/ProtectedRoute.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── context/ThemeContext.jsx
│   │   ├── context/ToastContext.jsx
│   │   ├── pages/Landing.jsx
│   │   ├── pages/Login.jsx
│   │   ├── pages/Register.jsx
│   │   ├── pages/Dashboard.jsx
│   │   ├── pages/PromptBuilder.jsx
│   │   ├── pages/History.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## License

MIT
