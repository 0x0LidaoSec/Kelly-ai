import { createClient } from 'redis';
import dotenv from 'dotenv';
dotenv.config();

let client = null;
let connectionAttempts = 0;
const MAX_RETRIES = 3;

const getRedisClient = async () => {
    const rawUrl = process.env.REDIS_URL || '';
    const url = rawUrl.replace(/^["']|["']$/g, '');

    if (!url) {
        console.error('❌ REDIS_URL not configured');
        return null;
    }

    // Create a fresh connection for each call (better for Serverless)
    try {
        const newClient = createClient({ url, socket: { connectTimeout: 5000 } });
        
        newClient.on('error', err => {
            console.error('Redis error:', err.message);
        });

        await newClient.connect();
        return newClient;
    } catch (error) {
        console.error('❌ Redis connection failed:', error.message);
        return null;
    }
};

// Stats Structure in Redis:
// Hash Key: 'kelly_stats'
// Fields: YYYY-MM-DD -> JSON string: { visits: 10, chats: 5 }

const loadStats = async () => {
    const redisClient = await getRedisClient();
    if (!redisClient) return {};
    
    try {
        const allStats = await redisClient.hGetAll('kelly_stats');
        
        const parsedStats = {};
        for (const [date, data] of Object.entries(allStats)) {
            parsedStats[date] = JSON.parse(data);
        }
        return parsedStats;
    } catch (e) {
        console.error("Could not load stats from Redis", e.message);
        return {};
    } finally {
        try {
            await redisClient.disconnect();
        } catch (err) {
            // Silently close
        }
    }
};

const saveDayStats = async (date, data) => {
    const redisClient = await getRedisClient();
    if (!redisClient) return;
    
    try {
        await redisClient.hSet('kelly_stats', date, JSON.stringify(data));
    } catch (e) {
        console.error("Could not save stats to Redis", e.message);
    } finally {
        try {
            await redisClient.disconnect();
        } catch (err) {
            // Silently close
        }
    }
};

const getToday = () => {
    return new Date().toISOString().split('T')[0];
};

export const recordVisit = async () => {
    const today = getToday();
    const stats = await loadStats();
    if (!stats[today]) stats[today] = { visits: 0, chats: 0 };
    stats[today].visits += 1;
    await saveDayStats(today, stats[today]);
};

export const recordChat = async () => {
    const today = getToday();
    const stats = await loadStats();
    if (!stats[today]) stats[today] = { visits: 0, chats: 0 };
    stats[today].chats += 1;
    await saveDayStats(today, stats[today]);
};

export const getStatsSummary = async (days = 7) => {
    const stats = await loadStats();
    const dates = Object.keys(stats).sort().reverse().slice(0, days);
    
    let totalVisits = 0;
    let totalChats = 0;
    let summaryText = `📊 *Statistiques des ${days} derniers jours:*\n\n`;

    if (dates.length === 0) {
        return "Aucune statistique disponible.";
    }

    dates.forEach(date => {
        const d = stats[date];
        summaryText += `📅 ${date} - Visites: ${d.visits} | Questions: ${d.chats}\n`;
        totalVisits += d.visits || 0;
        totalChats += d.chats || 0;
    });

    summaryText += `\n*TOTAL (${dates.length} jours) :*\n👁️ ${totalVisits} Visites\n💬 ${totalChats} Questions posées`;
    return summaryText;
};

