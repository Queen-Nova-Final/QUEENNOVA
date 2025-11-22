module.exports = {
    name: "modepublic",
    owner: true,

    run: async ({ sock, msg, db }) => {
        const from = msg.key.remoteJid;

        db.mode = "public";

        sock.sendMessage(from, { 
            text: "🌐 *Mode switched to PUBLIC*\nEveryone can use commands now." 
        });
    }
};
