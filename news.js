// src/commands/fun/news.js
const settings = require("../../settings.js");

module.exports = {
    name: "news",
    owner: false,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        try {
            // free (unofficial) Inshorts mirror
            const res = await fetch("https://inshorts.deta.dev/news?category=all");
            const j = await res.json();
            if (!j || !j.data || !j.data.length) {
                return sock.sendMessage(from, { text: "❌ Could not fetch news right now." });
            }
            // send top 5 headlines
            const top = j.data.slice(0, 5);
            let body = "📰 Top News:\n\n";
            top.forEach((item, idx) => {
                body += `${idx + 1}. ${item.title}\n${item.readMoreUrl ? item.readMoreUrl : item.url}\n\n`;
            });
            await sock.sendMessage(from, { text: body });
        } catch (e) {
            console.error("news error:", e);
            await sock.sendMessage(from, { text: settings.styled("❌ Could not fetch news right now.") });
        }
    }
};
