module.exports = {
    name: "ping",

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        const start = Date.now();

        const sent = await sock.sendMessage(from, { text: "🏓 Pinging…" });
        const ping = Date.now() - start;

        sock.sendMessage(from, { text: `🏓 *Pong!* ${ping}ms` }, { quoted: sent });
    }
};
