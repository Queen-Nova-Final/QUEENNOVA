const axios = require("axios");

module.exports = {
    name: "facebook",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;

        if (!args[0])
            return sock.sendMessage(from, {
                text: "❗ Provide Facebook link.\nExample: facebook https://fb.com/video/xyz"
            });

        try {
            const res = await axios.get(`https://api.akuari.my.id/down/fb?link=${args[0]}`);
            const link = res.data.result.hd;

            await sock.sendMessage(from, {
                video: { url: link },
                caption: "📘 *Facebook Video Downloaded*"
            });

        } catch {
            sock.sendMessage(from, { text: "❌ Facebook download failed." });
        }
    }
};
