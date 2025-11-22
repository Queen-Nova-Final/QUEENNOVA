const db = require("../../lib/menus");

module.exports = {
    name: "alwaysonline",
    owner: true,

    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        if (!isOwner) return sock.sendMessage(from, { text: "⛔ Owner only." });

        const mode = args[0];
        if (!mode) return sock.sendMessage(from, { text: "Usage: alwaysonline on/off" });

        db.alwaysonline = mode === "on";

        sock.sendMessage(from, { text: `Always Online: ${db.alwaysonline ? "ON" : "OFF"}` });
    }
};
