module.exports = {
    name: "kick",
    admin: true,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        const m = msg.message?.extendedTextMessage;
        
        if (!m?.contextInfo?.mentionedJid)
            return sock.sendMessage(from, { text: "❌ Tag the user you want to kick." });

        const target = m.contextInfo.mentionedJid[0];

        await sock.groupParticipantsUpdate(
            from, 
            [target], 
            "remove"
        );

        await sock.sendMessage(from, {
            text: `🚫 User removed successfully.`
        });
    }
};
