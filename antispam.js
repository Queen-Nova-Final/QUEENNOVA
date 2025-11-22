module.exports = {
    name: "antispam",
    owner: true,
    desc: "Enable or disable anti-spam mode",

    run: async ({ sock, msg, args, db }) => {
        const from = msg.key.remoteJid;
        if (!args[0]) return sock.sendMessage(from, { text: "Use: antispam on / off" });

        if (args[0].toLowerCase() === "on") {
            db.antispam = true;
            sock.sendMessage(from, { text: "🚫 Anti-Spam: ENABLED" });
        } 
        else if (args[0].toLowerCase() === "off") {
            db.antispam = false;
            sock.sendMessage(from, { text: "🚫 Anti-Spam: DISABLED" });
        }
    }
};
