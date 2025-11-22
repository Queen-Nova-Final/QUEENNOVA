const Moderation = require("../../lib/moderation");

module.exports = {
    name: "clearwarn",
    admin: true,
    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const m = msg.message?.extendedTextMessage;
        let target = args[0];

        if (!m?.contextInfo?.mentionedJid && !target) {
            return sock.sendMessage(from, { text: "Usage: clearwarn @user or clearwarn <number@whatsapp.net>" });
        }

        if (m?.contextInfo?.mentionedJid) target = m.contextInfo.mentionedJid[0];

        const ok = Moderation.clearWarn(target);
        if (ok) return sock.sendMessage(from, { text: "✅ Warns cleared." });
        return sock.sendMessage(from, { text: "No warns to clear." });
    }
};
