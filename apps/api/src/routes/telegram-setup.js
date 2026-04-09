import { Router } from 'express';
import TelegramBot from 'node-telegram-bot-api';
import logger from '../utils/logger.js';

const router = Router();

const token = process.env.TELEGRAM_BOT_TOKEN;
const webhookUrl = process.env.TELEGRAM_WEBHOOK_URL;

// Route pour configurer manuellement le webhook Telegram
router.post('/setup', async (req, res) => {
    if (!token || !webhookUrl) {
        return res.status(400).json({
            error: 'Missing TELEGRAM_BOT_TOKEN or TELEGRAM_WEBHOOK_URL'
        });
    }

    try {
        const bot = new TelegramBot(token);

        // Nettoyer les anciens webhooks d'abord
        await bot.deleteWebHook();
        logger.info('Old webhook deleted');

        // Configurer le nouveau webhook
        await bot.setWebHook(webhookUrl);
        logger.info(`✅ Webhook configuré: ${webhookUrl}`);

        res.json({
            ok: true,
            message: `Webhook configuré avec succès: ${webhookUrl}`
        });
    } catch (error) {
        logger.error('Webhook setup error:', error.message);
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
});

// Route pour vérifier l'état du webhook
router.get('/status', async (req, res) => {
    if (!token) {
        return res.status(400).json({ error: 'Missing TELEGRAM_BOT_TOKEN' });
    }

    try {
        const bot = new TelegramBot(token);
        const webhookInfo = await bot.getWebHookInfo();
        
        res.json({
            ok: true,
            webhook: webhookInfo
        });
    } catch (error) {
        logger.error('Webhook status error:', error.message);
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
});

export default router;
