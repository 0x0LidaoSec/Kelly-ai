import { createClient } from 'redis';
import dotenv from 'dotenv';
dotenv.config();

let client = null;

const getRedisClient = async () => {
    if (!client) {
        // Enlève les guillemets superflus si présents
        const rawUrl = process.env.REDIS_URL || '';
        const url = rawUrl.replace(/^["']|["']$/g, '');

        client = createClient({ url });
        
        client.on('error', err => {
            console.error('Redis Client Error', err);
            // Empêcher l'API de crasher complètement si Redis ne répond pas
            client = null; 
        });

        // timeout de sécurité
        try {
            await client.connect();
            console.log('✅ Connecté à Redis (Stats)');
        } catch (error) {
            console.error('❌ Impossible de se connecter à Redis:', error.message);
            client = null;
        }
    }
    return client;
};

// Stats Structure in Redis:
// Hash Key: 'kelly_stats'
// Fields: YYYY-MM-DD -> JSON string: { visits: 10, chats: 5 }

const loadStats = async () => {
    try {
        const redisClient = await getRedisClient();
        if (!redisClient) return {}; // Repli si Redis est down
        
        const allStats = await redisClient.hGetAll('kelly_stats');
        
        const parsedStats = {};
        for (const [date, data] of Object.entries(allStats)) {
            parsedStats[date] = JSON.parse(data);
        }
        return parsedStats;
    } catch (e) {
        console.error("Could not load stats from Redis", e.message);
        return {};
    }
};

const saveDayStats = async (date, data) => {
    try {
        const redisClient = await getRedisClient();
        if (!redisClient) return; // Repli si Redis est down
        
        await redisClient.hSet('kelly_stats', date, JSON.stringify(data));
    } catch (e) {
        console.error("Could not save stats to Redis", e.message);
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

