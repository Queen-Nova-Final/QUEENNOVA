module.exports = {
    name: "owner",

    run: async ({ sock, msg, config }) => {
        const from = msg.key.remoteJid;

        sock.sendMessage(from, { 
            text: `👑 *Owner:* ${config.OWNER_NAME}\n📞 *Contact:* ${config.OWNER_NUMBER}`
        });
    }
};
