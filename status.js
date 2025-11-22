const os = require("os");

module.exports = {
    name: "status",

    run: async ({ sock, msg, prefix, config, commands }) => {
        const from = msg.key.remoteJid;

        const totalCommands = commands.size;
        const ram = (os.totalmem() - os.freemem()) / (1024 * 1024);
        const cpu = os.loadavg()[0].toFixed(2);

        sock.sendMessage(from, { 
            text:
`╔═════ 𝙎𝙮𝙨𝙩𝙚𝙢 𝙎𝙩𝙖𝙩𝙪𝙨 ═════╗
➤ Status: Alive 🟢
➤ Mode: ${config.MODE}
➤ RAM Used: ${ram.toFixed(1)} MB
➤ CPU Load: ${cpu}
➤ Commands: ${totalCommands}
➤ Prefix: ${prefix}
╚════════════════════╝`
        });
    }
};	
