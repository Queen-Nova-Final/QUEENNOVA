module.exports = {
    name: "demote",
    admin: true,
    owner: true,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        const m = msg.message?.extendedTextMessage;

        if (!m?.contextInfo?.mentionedJid)
            return sock.sendMessage(from, { text: "❌ Tag someone to demote." });

        const target = m.contextInfo.mentionedJid[0];

        await sock.groupParticipantsUpdate(
            from,
            [target],
            "demote"
        );

        return sock.sendMessage(from, {
            text: `⬇️ User demoted from admin.`
        });
    }
};
