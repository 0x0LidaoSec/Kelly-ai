import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';
import { recordChat } from './stats.js';

dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN;
const channelId = process.env.TELEGRAM_LOG_CHANNEL_ID;
const webhookUrl = process.env.TELEGRAM_WEBHOOK_URL;

let bot = null;

if (token) {
    bot = new TelegramBot(token);
    console.log("🤖 Telegram Bot initialized (Webhook Mode)");

    // Configurer le webhook si on est en production
    if (webhookUrl) {
        bot.setWebHook(webhookUrl)
            .then(() => console.log(`✅ Webhook configuré: ${webhookUrl}`))
            .catch(err => console.error('❌ Erreur webhook:', err.message));
    } else {
        console.log("⚠️ TELEGRAM_WEBHOOK_URL non défini. Le bot ne répondra pas aux messages.");
    }
} else {
    console.log("⚠️ No TELEGRAM_BOT_TOKEN found. Bot is disabled.");
}

// Fonction pour envoyer des logs au canal
export const sendLogToChannel = async (message) => {
    if (!bot || !channelId) return;
    try {
        await bot.sendMessage(channelId, message, { parse_mode: 'Markdown' });
    } catch (err) {
        console.error("❌ Erreur d'envoi Telegram:", err.message);
    }
};

