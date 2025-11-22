// src/commands/security/resetwarns.js
const Moderation = require("../../lib/moderation");

module.exports = {
    name: "resetwarns",
    owner: true,
    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        Moderation.resetAllWarns();
        sock.sendMessage(from, { text: "✅ All warns reset." });
    }
};
