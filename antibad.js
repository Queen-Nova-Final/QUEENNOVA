// src/commands/security/antibad.js
module.exports = {
    name: "antibad",
    owner: true,
    run: async ({ sock, msg, args, db, isOwner }) => {
        const from = msg.key.remoteJid;
        if (!isOwner) return sock.sendMessage(from, { text: "⛔ Owner only." });

        if (!args[0]) return sock.sendMessage(from, { text: "Usage: antibad on / off" });
        const mode = args[0].toLowerCase();
        if (mode === "on") {
            db.antibad = true;
            return sock.sendMessage(from, { text: "🛡️ AntiBad: ENABLED" });
        } else if (mode === "off") {
            db.antibad = false;
            return sock.sendMessage(from, { text: "🛡️ AntiBad: DISABLED" });
        } else {
            return sock.sendMessage(from, { text: "Usage: antibad on / off" });
        }
    }
};
