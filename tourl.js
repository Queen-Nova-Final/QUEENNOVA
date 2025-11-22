const uploadImage = require("../../lib/functions").uploadImage;

module.exports = {
    name: "tourl",

    run: async ({ sock, msg }) => {
        const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        if (!quoted) return sock.sendMessage(msg.key.remoteJid, { text: "Reply an image/video." });

        const buffer = await sock.downloadMediaMessage(msg);
        const url = await uploadImage(buffer);

        await sock.sendMessage(msg.key.remoteJid, { text: `Uploaded ✔\n${url}` });
    }
};
