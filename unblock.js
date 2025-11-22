module.exports = {
    name: "unblock",
    owner: true,

    run: async ({ sock, msg }) => {
        const m = msg.message?.extendedTextMessage;

        if (!m?.contextInfo?.mentionedJid)
            return sock.sendMessage(msg.key.remoteJid, { text: "❌ Tag a user to unblock." });

        const jid = m.contextInfo.mentionedJid[0];

        await sock.updateBlockStatus(jid, "unblock");

        return sock.sendMessage(msg.key.remoteJid, { 
            text: `✅ User has been unblocked.` 
        });
    }
};
