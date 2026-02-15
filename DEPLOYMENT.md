# 🚀 How to Deploy PromptForge for Free

This guide walks you through deploying your full-stack MERN application using free-tier services.

**The Stack:**
- **Frontend**: [Vercel](https://vercel.com) (Best for React/Vite)
- **Backend**: [Render](https://render.com) (Great free tier for Node.js)
- **Database**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Managed MongoDB)

---

## Prerequisite: Push to GitHub

1. **Create a GitHub Repository**
   - Go to [GitHub.com](https://github.com/new) and creating a new repository named `promptforge`.
   - **Do NOT** check "Initialize with README" (you already have code).

2. **Push your code**
   Open your terminal in the project root (`c:\Users\srian\OneDrive\Desktop\Promptz`) and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   # Replace the URL below with YOUR repository URL from step 1
   git remote add origin https://github.com/YOUR_USERNAME/promptforge.git
   git push -u origin main
   ```

---

## Step 1: Deploy Backend (Render)

1. Sign up/Log in to [Render](https://dashboard.render.com/).
2. Click **New +** -> **Web Service**.
3. Connect your GitHub account and select your `promptforge` repo.
4. Configure the service:
   - **Name**: `promptforge-backend`
   - **Region**: Closest to you (e.g., Singapore, Frankfurt, Oregon)
   - **Branch**: `main`
   - **Root Directory**: `backend` (Important!)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: Free

5. Scroll down to **Environment Variables** and add these keys (copy values from your local `.env`):
   - `MONGO_URI`: Your MongoDB connection string (make sure to allow access from anywhere `0.0.0.0/0` in Atlas Network Access).
   - `JWT_SECRET`: A random secret string.
   - `MISTRAL_API_KEY`: Your Mistral API key.
   - `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID.
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: `https://promptforge-frontend.vercel.app` (You don't have this URL yet, enter a placeholder like `*` for now, update it after deploying frontend).

6. Click **Create Web Service**. Wait for it to deploy.
7. **Copy your Backend URL** (e.g., `https://promptforge-backend.onrender.com`). You will need this for the frontend.

---

## Step 2: Deploy Frontend (Vercel)

1. Sign up/Log in to [Vercel](https://vercel.com).
2. Click **Add New** -> **Project**.
3. Import your `promptforge` GitHub repo.
4. Configure the project:
   - **Framework Preset**: Vite (should be auto-detected)
   - **Root Directory**: Click "Edit" and select `frontend`.
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `dist` (default)

5. Open **Environment Variables** section and add:
   - `VITE_API_URL`: Your **Render Backend URL** from Step 1 (e.g., `https://promptforge-backend.onrender.com/api`).
     *Note: Make sure to include `/api` at the end!*
   - `VITE_GOOGLE_CLIENT_ID`: Your Google OAuth Client ID.

6. Click **Deploy**.
7. Once specific, **Copy your Frontend URL** (e.g., `https://promptforge-frontend.vercel.app`).

---

## Step 3: Final Configuration

1. **Update Backend CORS**:
   - Go back to Render Dashboard -> `promptforge-backend` -> Environment.
   - Update `FRONTEND_URL` to your actual Vercel URL (remove trailing slash).

2. **Update Google Cloud Console**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
   - Edit your OAuth 2.0 Client ID.
   - Add your **Vercel Frontend URL** to **Authorized JavaScript Origins**.
     - Example: `https://promptforge-frontend.vercel.app`
   - Save changes.

---

## 🎉 Done!
Your app is now live on the internet!
- Backend spins down after inactivity (free tier limitation on Render), so the first request might take ~50 seconds.
- Frontend is deployed globally via Vercel's CDN.
