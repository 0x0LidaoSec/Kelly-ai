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

## ☁️ Déploiement sur Vercel (Recommandé en 2 projets)

Pour garantir une meilleure performance, éviter les conflits de cache et faciliter la maintenance, il est fortement recommandé de déployer ce "monorepo" en **deux projets Vercel distincts** : un pour le Frontend, un pour le Backend.

### 1. Déploiement du Backend (API Node.js)
1. Sur le tableau de bord Vercel, cliquez sur **Add New Project** et sélectionnez votre dépôt.
2. Dans la section **Root Directory**, cliquez sur `Edit` et sélectionnez `apps/api`.
3. Vercel détectera automatiquement Node.js.
4. Dans **Environment Variables**, ajoutez :
   - `OPENAI_API_KEY`=votre-cle-openrouter
   - `OPENAI_BASE_URL`=https://openrouter.ai/api/v1
   - `OPENAI_MODEL_NAME`=openai/gpt-5.4-mini
5. Cliquez sur **Deploy**.
6. Une fois déployé, **copiez l'URL** fournie par Vercel (ex: `https://kelly-ai-api.vercel.app`).

### 2. Déploiement du Frontend (Web React)
1. Retournez sur le tableau de bord Vercel, cliquez sur **Add New Project** et sélectionnez *le même dépôt*.
2. Dans la section **Root Directory**, cliquez sur `Edit` et sélectionnez `apps/web`.
3. Vercel détectera la configuration **Vite**.
4. Dans **Environment Variables**, ajoutez :
   - `VITE_API_URL`=l-url-de-votre-backend-copiee-a-letape-precedente (sans le slash à la fin)
5. Cliquez sur **Deploy**.

> **Note :** Le routage (SPA) est géré automatiquement par Vercel pour le Frontend React si le framework `Vite` est sélectionné, et un fichier `vercel.json` est inclus dans `apps/api/` pour diriger les requêtes Serverless vers Express.