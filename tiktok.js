const axios = require("axios");

module.exports = {
    name: "tiktok",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;

        if (!args[0])
            return sock.sendMessage(from, {
                text: "❗ Provide TikTok link.\nExample: tiktok https://tiktok.com/xyz"
            });

        try {
            const res = await axios.get(`https://api.akuari.my.id/down/tiktok?link=${args[0]}`);
            const link = res.data.result.video_nowm;

            await sock.sendMessage(from, {
                video: { url: link },
                caption: "🎶 *TikTok Downloaded (No Watermark)*"
            });

        } catch {
            sock.sendMessage(from, { text: "❌ TikTok download failed." });
        }
    }
};
