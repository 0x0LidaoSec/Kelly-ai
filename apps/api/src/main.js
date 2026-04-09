import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const envPath = join(__dirname, '..', '.env');

dotenv.config({ path: envPath });

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import routes from './routes/index.js';
import { errorMiddleware } from './middleware/index.js';
import logger from './utils/logger.js';
import { recordVisit } from './utils/stats.js';
import './utils/telegram.js'; // Initialize Bot

const app = express();

// Track ONLY website visits (exclude telegram webhooks, health checks, and internal API calls)
app.use((req, res, next) => {
	// Only track visits from actual user page loads on the website
	// Exclude: health checks, telegram webhooks, internal API routes
	const shouldTrack = 
		req.method === 'GET' && 
		!req.path.includes('/health') && 
		!req.path.includes('/telegram') &&
		!req.path.includes('/chat');
		
	if (shouldTrack) {
		recordVisit().catch(err => console.error('Error recording visit:', err));
	}
	next();
});

process.on('uncaughtException', (error) => {
	logger.error('Uncaught exception:', error);
});
  
process.on('unhandledRejection', (reason, promise) => {
	logger.error('Unhandled rejection at:', promise, 'reason:', reason);
});

process.on('SIGINT', async () => {
	logger.info('Interrupted');
	process.exit(0);
});

process.on('SIGTERM', async () => {
	logger.info('SIGTERM signal received');

	await new Promise(resolve => setTimeout(resolve, 3000));

	logger.info('Exiting');
	process.exit();
});

app.use(helmet());
app.use(cors({
	origin: true, // Allow all origins for ngrok
	credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rendre l'API compatible avec le dev local (racine / ) et Vercel Serverless (/api/)
app.use('/api', routes());
app.use('/', routes());

app.use(errorMiddleware);

app.use((req, res) => {
	res.status(404).json({ error: 'Route not found' });
});

// Vercel : Ne pas démarrer le serveur si on est sur l'environnement Serverless
if (!process.env.VERCEL) {
	const port = process.env.PORT || 5000;
	const server = app.listen(port, () => {
		logger.info(`🚀 API Server running on http://localhost:${port}`);
	});

	server.on('error', (err) => {
		logger.error('Server error:', err);
	});
}

// Export indispensable pour Vercel (Transformer Express en Fonction Serverless)


export default app;
