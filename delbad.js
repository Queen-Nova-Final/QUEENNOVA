const Moderation = require("../../lib/moderation");

module.exports = {
    name: "delbad",
    owner: true,
    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        if (!isOwner) return sock.sendMessage(from, { text: "⛔ Owner only." });

        const word = args.join(" ").trim();
        if (!word) return sock.sendMessage(from, { text: "Usage: delbad <word>" });
        const ok = Moderation.delBadWord(word);
        if (ok) return sock.sendMessage(from, { text: `✅ Bad word '${word}' deleted.` });
        return sock.sendMessage(from, { text: "Word not found." });
    }
};
