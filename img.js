const axios = require("axios");

module.exports = {
    name: "img",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const prompt = args.join(" ");

        if (!prompt)
            return sock.sendMessage(from, { text: "❗ Provide image prompt.\nExample: img Queen Nova Warrior" });

        try {
            const res = await axios.post("https://api.ainc.cloud/images/generations", {
                model: "flux",
                prompt
            });

            const url = res.data.data[0].url;

            await sock.sendMessage(from, {
                image: { url },
                caption: "🖼️ *AI Image Generated*"
            });

        } catch {
            sock.sendMessage(from, { text: "❌ Image generator offline." });
        }
    }
};
