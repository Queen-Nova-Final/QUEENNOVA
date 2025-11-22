module.exports = {
    name: "promote",
    admin: true,
    owner: true,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        const m = msg.message?.extendedTextMessage;

        if (!m?.contextInfo?.mentionedJid)
            return sock.sendMessage(from, { text: "❌ Tag someone to promote." });

        const target = m.contextInfo.mentionedJid[0];

        await sock.groupParticipantsUpdate(
            from,
            [target],
            "promote"
        );

        await sock.sendMessage(from, {
            text: `🛡️ User promoted to admin.`
        });
    }
};
