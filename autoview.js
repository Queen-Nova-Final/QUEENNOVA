const db = require("../../lib/menus");

module.exports = {
    name: "autoview",
    owner: true,

    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        if (!isOwner) return sock.sendMessage(from, { text: "⛔ Owner only." });

        const mode = args[0];
        if (!mode) return sock.sendMessage(from, { text: "Usage: autoview on/off" });

        db.autoview = mode === "on";

        sock.sendMessage(from, { text: `Auto-view statuses: ${db.autoview ? "ON" : "OFF"}` });
    }
};
