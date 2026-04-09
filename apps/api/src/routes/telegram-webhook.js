import { Router } from 'express';
import TelegramBot from 'node-telegram-bot-api';
import { getStatsSummary, recordChat } from '../utils/stats.js';
import { sendLogToChannel } from '../utils/telegram.js';
import logger from '../utils/logger.js';

const router = Router();

const token = process.env.TELEGRAM_BOT_TOKEN;
const webhookUrl = process.env.TELEGRAM_WEBHOOK_URL;
let bot = null;
let webhookConfigured = false;

const getBot = () => {
    if (!bot && token) {
        bot = new TelegramBot(token);
    }
    return bot;
};

const ensureWebhookConfigured = async () => {
    if (webhookConfigured || !bot) return;
    
    try {
        if (webhookUrl) {
            await bot.setWebHook(webhookUrl);
            webhookConfigured = true;
            logger.info(`✅ Webhook configured automatically: ${webhookUrl}`);
        }
    } catch (error) {
        logger.error('Failed to configure webhook automatically:', error.message);
    }
};

// Route pour recevoir les mises à jour Telegram
router.post('/', async (req, res) => {
    const telegramBot = getBot();
    
    if (!telegramBot) {
        logger.warn('Telegram bot not configured');
        return res.status(200).json({ ok: true });
    }

    // Ensure webhook is configured on first request
    await ensureWebhookConfigured();

    try {
        const update = req.body;
        logger.info('Telegram webhook received update:', { update_id: update.update_id });

        // Gère les commandes texte
        if (update.message) {
            const msg = update.message;
            const chatId = msg.chat.id;
            const text = msg.text || '';

            if (text.startsWith('/start')) {
                logger.info('Received /start command from chat:', chatId);
                
                const opts = {
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: "📊 Stats Aujourd'hui", callback_data: 'stats_1' }],
                            [{ text: "📈 Stats 7 Derniers Jours", callback_data: 'stats_7' }],
                            [{ text: "📈 Stats du Mois", callback_data: 'stats_30' }]
                        ]
                    }
                };

                await telegramBot.sendMessage(
                    chatId,
                    "👋 Bonjour Boss ! C'est Kelly AI Bot.\nQue veux-tu consulter aujourd'hui ?",
                    opts
                );
            }
        }

        // Gère les clics sur les boutons (callback queries)
        if (update.callback_query) {
            const callbackQuery = update.callback_query;
            const chatId = callbackQuery.message.chat.id;
            const data = callbackQuery.data; // 'stats_1', 'stats_7', etc.
            const callbackId = callbackQuery.id;

            logger.info('Received callback query:', { data, chatId });

            if (data.startsWith('stats_')) {
                const days = parseInt(data.replace('stats_', ''));
                const text = await getStatsSummary(days);

                await telegramBot.sendMessage(chatId, text, { parse_mode: 'Markdown' });
                logger.info('Sent stats to user');
            }

            // Répond au callback pour supprimer le loader
            await telegramBot.answerCallbackQuery(callbackId);
        }

        res.status(200).json({ ok: true });
    } catch (error) {
        logger.error('Webhook error:', error.message);
        res.status(200).json({ ok: true }); // Toujours répondre 200 à Telegram
    }
});

// Route pour configurer le webhook manuellement (GET pour faciliter le test)
router.get('/setup', async (req, res) => {
    if (!token || !webhookUrl) {
        return res.status(400).json({
            error: 'Missing TELEGRAM_BOT_TOKEN or TELEGRAM_WEBHOOK_URL'
        });
    }

    try {
        const telegramBot = getBot();
        
        // Nettoyer les anciens webhooks d'abord
        await telegramBot.deleteWebHook();
        logger.info('Old webhook deleted');

        // Configurer le nouveau webhook
        await telegramBot.setWebHook(webhookUrl);
        webhookConfigured = true;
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
        const telegramBot = getBot();
        const webhookInfo = await telegramBot.getWebHookInfo();
        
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
