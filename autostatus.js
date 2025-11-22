const db = require("../../lib/menus");

module.exports = {
    name: "autostatus",
    owner: true,

    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        if (!isOwner) return sock.sendMessage(from, { text: "⛔ Owner only." });

        const mode = args[0];
        if (!mode) return sock.sendMessage(from, { text: "Usage: autostatus on/off" });

        db.autostatus = mode === "on";

        sock.sendMessage(from, { text: `Auto-status: ${db.autostatus ? "ON" : "OFF"}` });
    }
};
