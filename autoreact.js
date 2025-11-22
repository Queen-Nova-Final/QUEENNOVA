const db = require("../../lib/menus");

module.exports = {
    name: "autoreact",
    owner: true,

    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        if (!isOwner) return sock.sendMessage(from, { text: "⛔ Owner only." });

        const mode = args[0];
        if (!mode) return sock.sendMessage(from, { text: "Usage: autoreact on/off" });

        db.autoreact = mode === "on";

        sock.sendMessage(from, { text: `Auto-react: ${db.autoreact ? "ON" : "OFF"}` });
    }
};
