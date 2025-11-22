module.exports = {
    name: "toimg",

    run: async ({ sock, msg }) => {
        const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;

        if (!quoted || !quoted.stickerMessage)
            return sock.sendMessage(msg.key.remoteJid, { text: "Reply to a sticker." });

        const buffer = await sock.downloadMediaMessage(msg);

        await sock.sendMessage(msg.key.remoteJid, { image: buffer, caption: "Converted ✔" });
    }
};
