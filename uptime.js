const os = require("os");

module.exports = {
    name: "uptime",

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        let uptime = os.uptime();

        const h = Math.floor(uptime / 3600);
        const m = Math.floor((uptime % 3600) / 60);
        const s = uptime % 60;

        sock.sendMessage(from, { 
            text: `⏳ *Uptime:* ${h}h ${m}m ${s}s`
        });
    }
};
