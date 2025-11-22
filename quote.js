const axios = require("axios");

module.exports = {
    name: "quote",

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;

        try {
            const res = await axios.get("https://api.quotable.io/random");
            sock.sendMessage(from, {
                text: `💬 *Quote:* ${res.data.content}`
            });

        } catch {
            sock.sendMessage(from, { text: "❌ Quote service offline." });
        }
    }
};
