module.exports = {
    name: "antilink",
    owner: true,
    desc: "Enable or disable anti-link system",

    run: async ({ sock, msg, args, db }) => {
        const from = msg.key.remoteJid;
        if (!args[0]) return sock.sendMessage(from, { text: "Use: antilink on / off" });

        if (args[0].toLowerCase() === "on") {
            db.antilink = true;
            sock.sendMessage(from, { text: "🛡️ Anti-Link: ENABLED" });
        } 
        else if (args[0].toLowerCase() === "off") {
            db.antilink = false;
            sock.sendMessage(from, { text: "🛡️ Anti-Link: DISABLED" });
        }
    }
};
