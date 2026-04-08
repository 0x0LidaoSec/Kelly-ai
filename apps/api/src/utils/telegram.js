import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';
import { loadStats, getStatsSummary, recordChat } from './stats.js';

dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN;
const channelId = process.env.TELEGRAM_LOG_CHANNEL_ID;

let bot = null;

if (token) {
    bot = new TelegramBot(token, { polling: true });

    console.log("🤖 Telegram Bot initialized");

    // Interactive Bot Command
    bot.onText(/\/start|\/start@Kellyytaibot/, (msg) => {
        const chatId = msg.chat.id;

        const opts = {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "📊 Stats Aujourd'hui", callback_data: 'stats_1' }],
                    [{ text: "📈 Stats 7 Derniers Jours", callback_data: 'stats_7' }],
                    [{ text: "📈 Stats du Mois", callback_data: 'stats_30' }]
                ]
            }
        };

        bot.sendMessage(chatId, "👋 Bonjour Boss ! C'est Kelly AI Bot.\nQue veux-tu consulter aujourd'hui ?", opts);
    });

    // Handle Inline Button Callbacks
    bot.on('callback_query', async (callbackQuery) => {
        const message = callbackQuery.message;
        const data = callbackQuery.data; // e.g., 'stats_1'

        if (data.startsWith('stats_')) {
            const days = parseInt(data.replace('stats_', ''));
            const text = await getStatsSummary(days);

            bot.sendMessage(message.chat.id, text, { parse_mode: 'Markdown' });
        }
        
         // Answer callback to remove loading state on button
         bot.answerCallbackQuery(callbackQuery.id);
    });

} else {
    console.log("⚠️ No TELEGRAM_BOT_TOKEN found. Bot is disabled.");
}

// Function to send logs to the channel
export const sendLogToChannel = async (message) => {
    if (!bot || !channelId) return;
    try {
        await bot.sendMessage(channelId, message, { parse_mode: 'Markdown' });
    } catch (err) {
        console.error("❌ Erreur d'envoi Telegram:", err.message);
    }
};
