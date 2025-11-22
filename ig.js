const axios = require("axios");

module.exports = {
    name: "instagram",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;

        if (!args[0])
            return sock.sendMessage(from, {
                text: "❗ Provide Instagram link.\nExample: instagram https://instagram.com/p/xyz"
            });

        try {
            const res = await axios.get(`https://api.akuari.my.id/down/igdl?link=${args[0]}`);
            const media = res.data.result[0];

            await sock.sendMessage(from, {
                video: { url: media.url },
                caption: "📸 *Instagram Media Downloaded*"
            });

        } catch {
            sock.sendMessage(from, { text: "❌ Instagram download failed." });
        }
    }
};
