import { Router } from 'express';
import TelegramBot from 'node-telegram-bot-api';
import { getStatsSummary, recordChat } from '../utils/stats.js';
import { sendLogToChannel } from '../utils/telegram.js';

const router = Router();

const token = process.env.TELEGRAM_BOT_TOKEN;
const bot = token ? new TelegramBot(token) : null;

// Route pour recevoir les mises à jour Telegram
router.post('/', async (req, res) => {
    if (!bot) {
        return res.status(400).json({ error: 'Telegram not configured' });
    }

    try {
        const update = req.body;

        // Gère les commandes texte
        if (update.message) {
            const msg = update.message;
            const chatId = msg.chat.id;

            if (msg.text === '/start' || msg.text === '/start@Kellyytaibot') {
                const opts = {
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: "📊 Stats Aujourd'hui", callback_data: 'stats_1' }],
                            [{ text: "📈 Stats 7 Derniers Jours", callback_data: 'stats_7' }],
                            [{ text: "📈 Stats du Mois", callback_data: 'stats_30' }]
                        ]
                    }
                };

                await bot.sendMessage(
                    chatId,
                    "👋 Bonjour Boss ! C'est Kelly AI Bot.\nQue veux-tu consulter aujourd'hui ?",
                    opts
                );
            }
        }

        // Gère les clics sur les boutons
        if (update.callback_query) {
            const callbackQuery = update.callback_query;
            const chatId = callbackQuery.message.chat.id;
            const data = callbackQuery.data; // 'stats_1', 'stats_7', etc.

            if (data.startsWith('stats_')) {
                const days = parseInt(data.replace('stats_', ''));
                const text = await getStatsSummary(days);

                await bot.sendMessage(chatId, text, { parse_mode: 'Markdown' });
            }

            // Répond au callback pour supprimer le loader
            await bot.answerCallbackQuery(callbackQuery.id);
        }

        res.status(200).json({ ok: true });
    } catch (error) {
        console.error('Webhook error:', error.message);
        res.status(200).json({ ok: true }); // Toujours répondre 200 à Telegram
    }
});

export default router;
