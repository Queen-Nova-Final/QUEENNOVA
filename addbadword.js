// src/commands/security/addbad.js
const Moderation = require("../../lib/moderation");

module.exports = {
    name: "addbad",
    owner: true,
    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const word = args.join(" ").trim();
        if (!word) return sock.sendMessage(from, { text: "Usage: addbad <word>" });
        try {
            const ok = Moderation.addBadWord(word);
            if (ok) return sock.sendMessage(from, { text: `✅ Bad word '${word}' added.` });
            return sock.sendMessage(from, { text: "That word already exists." });
        } catch (e) {
            return sock.sendMessage(from, { text: `❌ Error: ${e.message}` });
        }
    }
};
