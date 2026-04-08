import express from 'express';
import logger from '../utils/logger.js';
import { getOpenAI } from '../utils/openai.js';
import { getGemini } from '../utils/gemini.js';
import { KELLY_AI_SYSTEM_PROMPT, YOUTUBE_SCRIPT_PROMPT } from '../utils/kelly-ai-config.js';
import { sendLogToChannel } from '../utils/telegram.js';
import { recordChat } from '../utils/stats.js';

const router = express.Router();

router.post('/', async (req, res) => {
	const { message, platform, game, style, level, provider = 'gemini', aimode = 'coach' } = req.body;

	if (!message || typeof message !== 'string' || message.trim() === '') {
		return res.status(400).json({ error: 'Missing or invalid message parameter' });
	}

	if (!platform || !game) {
		return res.status(400).json({ error: 'Platform and game are required' });
	}

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), 30000);

	const systemPrompt = aimode === 'youtube' ? YOUTUBE_SCRIPT_PROMPT : KELLY_AI_SYSTEM_PROMPT;

	// Construire le contexte utilisateur
	const userContext = `
Plateforme: ${platform}
Jeu: ${game}
Style de jeu: ${style || 'Non spécifié'}
Niveau du joueur: ${level || 'Non spécifié'}
Mode: ${aimode === 'youtube' ? 'Création Vidéo YouTube' : 'Assistant Gaming'}

Question: ${message.trim()}
	`.trim();

	logger.info('Kelly AI Request', {
		provider,
		platform,
		game,
		style,
		level,
		aimode,
		message: message.trim(),
	});

	// Enregistrer la question posée
	recordChat();

	// Envoyer un message dans le canal Telegram
	const telegramMessage = `
💬 *Nouvelle Question Kelly AI*
🎮 **Jeu:** ${game} | **Plateforme:** ${platform}
🤖 **Mode:** ${aimode} | **Provider:** ${provider}
❓ **Question:** _${message.trim()}_
	`.trim();
	sendLogToChannel(telegramMessage);

	try {
		let reply;

		if (provider === 'openai') {
			// Utiliser OpenAI ou OpenRouter (Configuré via OPENAI_BASE_URL)
			const openaiClient = getOpenAI();
			const modelName = process.env.OPENAI_MODEL_NAME || 'gpt-4o-mini';
			
			const response = await openaiClient.chat.completions.create({
				model: modelName,
				messages: [
					{
						role: 'system',
						content: systemPrompt,
					},
					{
						role: 'user',
						content: userContext,
					},
				],
				temperature: 0.7,
				max_tokens: 1500,
			});

			reply = response.choices[0].message.content || '';

			logger.info('OpenAI Response Success', {
				tokens: response.usage?.total_tokens || 0,
			});
		} else {
			// Utiliser Google Gemini (par défaut)
			const genai = getGemini();
			const model = genai.getGenerativeModel({ model: 'gemini-3.1-pro-preview' });

			const fullPrompt = `${systemPrompt}\n\n${userContext}`;
			
			const result = await model.generateContent(fullPrompt);
			const responseData = result.response;
			
			if (!responseData) {
				throw new Error('Gemini returned empty response');
			}
			
			reply = responseData.text();
			
			if (!reply || reply.trim() === '') {
				throw new Error('Gemini returned empty text');
			}

			logger.info('Gemini Response Success', {
				provider: 'gemini',
				textLength: reply.length,
			});
		}

		clearTimeout(timeoutId);
		
		// Ensure reply is always a string
		if (!reply || typeof reply !== 'string') {
			logger.warn('Reply is not a valid string', { reply, provider });
			return res.status(500).json({ error: 'Invalid response from AI provider' });
		}

		return res.status(200).json({
			reply,
			provider,
		});
	} catch (error) {
		clearTimeout(timeoutId);

		if (error.name === 'AbortError') {
			logger.error('Kelly AI Request Timeout');
			return res.status(504).json({ error: 'Request timeout' });
		}

		logger.error('Kelly AI Error', {
			provider,
			errorName: error.name,
			errorMessage: error.message,
			errorStatus: error.status,
			stack: error.stack,
		});

		return res.status(error.status || 500).json({
			error: error.message || 'Internal server error',
		});
	}
});

export default router;
