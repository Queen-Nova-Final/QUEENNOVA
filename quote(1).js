// src/commands/fun/quote.js
const settings = require("../../settings.js");

module.exports = {
    name: "quote",
    owner: false,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        try {
            const res = await fetch("https://api.quotable.io/random");
            const j = await res.json();
            if (!j || !j.content) {
                return sock.sendMessage(from, { text: "❌ Could not fetch a quote right now." });
            }
            const body = `💬 "${j.content}"\n— ${j.author || "unknown"}`;
            await sock.sendMessage(from, { text: body });
        } catch (e) {
            console.error("quote error:", e);
            await sock.sendMessage(from, { text: settings.styled("❌ Could not fetch a quote right now.") });
        }
    }
};
