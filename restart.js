module.exports = {
    name: "restart",
    owner: true,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;

        await sock.sendMessage(from, { text: "♻️ Restarting Queen Nova…" });

        process.exit(0);
    }
};
