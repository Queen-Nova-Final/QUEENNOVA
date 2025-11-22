// src/commands/fun/meme.js
const settings = require("../../settings.js");

module.exports = {
    name: "meme",
    owner: false,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        try {
            // free API: meme-api.com
            const res = await fetch("https://meme-api.com/gimme");
            const j = await res.json();
            // j contains: postLink, title, url, subreddit, preview
            if (!j || !j.url) {
                return sock.sendMessage(from, { text: settings.styled("❌ Could not fetch a meme right now.") });
            }
            const caption = `📣 ${j.title}\n🔗 ${j.postLink}\n🧾 ${j.subreddit}`;
            await sock.sendMessage(from, {
                image: { url: j.url },
                caption
            });
        } catch (e) {
            console.error("meme error:", e);
            await sock.sendMessage(from, { text: settings.styled("❌ Could not fetch a meme right now.") });
        }
    }
};
