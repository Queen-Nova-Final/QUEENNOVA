const axios = require("axios");

module.exports = {
    name: "animeai",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const prompt = args.join(" ");

        if (!prompt)
            return sock.sendMessage(from, { text: "❗ Provide anime prompt.\nExample: animeai Queen Nova demon mode" });

        try {
            const res = await axios.post("https://api.ainc.cloud/images/generations", {
                model: "anime-model",
                prompt
            });

            const url = res.data.data[0].url;

            await sock.sendMessage(from, {
                image: { url },
                caption: "🎎 *Anime AI Generated*"
            });

        } catch (err) {
            sock.sendMessage(from, { text: "❌ Anime generator offline." });
        }
    }
};
