# Kelly AI

A full-stack AI chat application built with React, Vite, Tailwind CSS, and Node.js/Express. The application uses OpenRouter as its AI provider (defaulting to the `openai/gpt-5.4-mini` model) and is fully configured for deployment on Vercel as a single monorepo project.

## 🚀 Features

- **Interactive AI Chat:** Powered by OpenRouter using standard OpenAI SDK compatibility.
- **Progressive Web App (PWA):** Installable on desktop and mobile devices.
- **Responsive UI:** Built with Tailwind CSS, Framer Motion, and Radix UI components.
- **Vercel Ready:** Seamless deployment with Express mapped to Vercel Serverless Functions.

## 📁 Project Structure

This is a monorepo containing:
- `apps/web/`: React + Vite frontend application.
- `apps/api/`: Express.js backend API.

## 🛠️ Setup & Local Development

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Create a `.env` file in `apps/api/` with your OpenRouter credentials:
   ```env
   OPENAI_API_KEY=sk-or-v1-...
   OPENAI_BASE_URL=https://openrouter.ai/api/v1
   OPENAI_MODEL_NAME=openai/gpt-5.4-mini
   ```

3. **Run Locally:**
   Start the frontend and backend in development mode:
   ```bash
   npm run dev
   ```

## ☁️ Deployment (Vercel)

The project includes a `vercel.json` file configured to deploy the frontend as a static build and the backend as Node.js serverless functions. 

1. Push your code to GitHub.
2. Import the repository in Vercel.
3. Keep the default build settings (Vercel will automatically read `vercel.json`).
4. Add your Environment Variables in the Vercel Dashboard.
5. Deploy! Both frontend and API will be routed automatically (e.g., frontend on `/` and API on `/api`).