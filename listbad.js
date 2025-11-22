const Moderation = require("../../lib/moderation");

module.exports = {
    name: "listbad",
    owner: true,
    run: async ({ sock, msg, isOwner }) => {
        const from = msg.key.remoteJid;
        if (!isOwner) return sock.sendMessage(from, { text: "⛔ Owner only." });

        const list = Moderation.listBadWords();
        if (!list.length) return sock.sendMessage(from, { text: "No bad words configured." });
        return sock.sendMessage(from, { text: `Bad words:\n• ${list.join("\n• ")}` });
    }
};
