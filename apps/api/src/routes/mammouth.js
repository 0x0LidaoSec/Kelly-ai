import express from 'express';
import logger from '../utils/logger.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { question } = req.body;

  if (!question || typeof question !== 'string' || question.trim() === '') {
    return res.status(400).json({ error: 'Missing or invalid question parameter' });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  const payload = {
    model: 'gpt-4.1',
    messages: [
      {
        role: 'system',
        content: 'Tu es l\'IA des Gamers propulsée par Kelly Gaming. Tu es un expert ultime en jeux vidéo (spécialiste Free Fire, PUBG, Fortnite). Tu tutoies l\'utilisateur, tu parles comme un gamer pro avec dynamisme. Quand c\'est pertinent, tu glisses subtilement le conseil de visiter la boutique kellyyt.com pour s\'équiper au top.',
      },
      {
        role: 'user',
        content: question.trim(),
      },
    ],
  };

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.MAMMOUTH_API_KEY}`,
  };

  logger.info('Mammouth API Request', {
    url: 'https://api.mammouth.ai/v1/chat/completions',
    headers: { 'Content-Type': headers['Content-Type'], 'Authorization': 'Bearer [REDACTED]' },
    payload,
  });

  try {
    const response = await fetch('https://api.mammouth.ai/v1/chat/completions', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const responseText = await response.text();
    logger.info('Mammouth API Response', {
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries()),
      body: responseText,
    });

    if (!response.ok) {
      // Fallback to gpt-4 model if gpt-4.1 returns 400
      if (response.status === 400 && payload.model === 'gpt-4.1') {
        logger.warn('gpt-4.1 returned 400, attempting fallback to gpt-4 model');

        const fallbackPayload = {
          ...payload,
          model: 'gpt-4',
        };

        logger.info('Mammouth API Fallback Request', {
          url: 'https://api.mammouth.ai/v1/chat/completions',
          headers: { 'Content-Type': headers['Content-Type'], 'Authorization': 'Bearer [REDACTED]' },
          payload: fallbackPayload,
        });

        const fallbackResponse = await fetch('https://api.mammouth.ai/v1/chat/completions', {
          method: 'POST',
          headers,
          body: JSON.stringify(fallbackPayload),
          signal: controller.signal,
        });

        const fallbackResponseText = await fallbackResponse.text();
        logger.info('Mammouth API Fallback Response', {
          status: fallbackResponse.status,
          statusText: fallbackResponse.statusText,
          headers: Object.fromEntries(fallbackResponse.headers.entries()),
          body: fallbackResponseText,
        });

        if (!fallbackResponse.ok) {
          throw new Error(`Mammouth API error (gpt-4 fallback): ${fallbackResponse.status} ${fallbackResponse.statusText} - ${fallbackResponseText}`);
        }

        const fallbackData = JSON.parse(fallbackResponseText);
        logger.info('Mammouth API Fallback Success', { data: fallbackData });
        return res.json(fallbackData);
      }

      throw new Error(`Mammouth API error: ${response.status} ${response.statusText} - ${responseText}`);
    }

    const data = JSON.parse(responseText);
    logger.info('Mammouth API Success', { data });

    if (!data.choices || !data.choices[0] || !data.choices[0].message || !data.choices[0].message.content) {
      throw new Error('Invalid response format from Mammouth API: missing expected fields');
    }

    res.json(data);
  } catch (error) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      logger.error('Mammouth API request timeout (30 seconds)');
      throw new Error('Mammouth API request timeout (30 seconds)');
    }

    logger.error('Mammouth API Error', {
      message: error.message,
      stack: error.stack,
    });

    throw error;
  }
});

export default router;