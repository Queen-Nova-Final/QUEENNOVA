module.exports = {
    name: "shutdown",
    owner: true,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;

        await sock.sendMessage(from, { 
            text: "🔻 Queen Nova shutting down…" 
        });

        process.exit(0);
    }
};
