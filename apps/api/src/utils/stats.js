import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STATS_FILE = path.join(__dirname, '..', '..', 'stats.json');

// Ensure stats file exists
if (!fs.existsSync(STATS_FILE)) {
    fs.writeFileSync(STATS_FILE, JSON.stringify({}, null, 2));
}

// Stats Structure:
// {
//    "YYYY-MM-DD": { visits: 10, chats: 5 }
// }

export const loadStats = () => {
    try {
        const data = fs.readFileSync(STATS_FILE, 'utf8');
        return JSON.parse(data);
    } catch {
        return {};
    }
};

export const saveStats = (stats) => {
    try {
        fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2));
    } catch (e) {
        console.error("Could not save stats", e);
    }
};

const getToday = () => {
    return new Date().toISOString().split('T')[0];
};

export const recordVisit = () => {
    const stats = loadStats();
    const today = getToday();
    if (!stats[today]) stats[today] = { visits: 0, chats: 0 };
    stats[today].visits += 1;
    saveStats(stats);
};

export const recordChat = () => {
    const stats = loadStats();
    const today = getToday();
    if (!stats[today]) stats[today] = { visits: 0, chats: 0 };
    stats[today].chats += 1;
    saveStats(stats);
};

export const getStatsSummary = (days = 7) => {
    const stats = loadStats();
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
