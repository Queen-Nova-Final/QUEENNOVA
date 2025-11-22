const { writeFileSync } = require("fs");
const { fromBuffer } = require("file-type");
const { sticker } = require("../../lib/functions");

module.exports = {
    name: "sticker",

    run: async ({ sock, msg }) => {
        const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        if (!quoted) return sock.sendMessage(msg.key.remoteJid, { text: "Reply an image or video!" });

        const type = Object.keys(quoted)[0];
        const buffer = await sock.downloadMediaMessage(msg);

        const pack = "Queen Nova";
        const author = "Nova AI";

        const stkr = await sticker(buffer, pack, author);

        await sock.sendMessage(msg.key.remoteJid, { sticker: stkr });
    }
};
