module.exports = {
    name: "modeprivate",
    owner: true,

    run: async ({ sock, msg, db }) => {
        const from = msg.key.remoteJid;

        db.mode = "private";

        sock.sendMessage(from, { 
            text: "🔐 *Mode switched to PRIVATE*\nOnly the owner can use commands now." 
        });
    }
};
