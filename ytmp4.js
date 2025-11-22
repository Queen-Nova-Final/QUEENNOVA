const axios = require("axios");

module.exports = {
    name: "ytmp4",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;

        if (!args[0])
            return sock.sendMessage(from, {
                text: "❗ Provide YouTube link.\nExample: ytmp4 https://youtu.be/xyz"
            });

        try {
            const res = await axios.get(`https://api.akuari.my.id/down/ytmp4?link=${args[0]}`);
            const data = res.data.result;

            await sock.sendMessage(from, {
                video: { url: data.url },
                caption: "🎬 *YouTube MP4 Downloaded*"
            });

        } catch {
            sock.sendMessage(from, { text: "❌ MP4 download failed." });
        }
    }
};	
