const axios = require("axios");

module.exports = {
    name: "fact",

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;

        try {
            const res = await axios.get("https://uselessfacts.jsph.pl/random.json?language=en");

            sock.sendMessage(from, {
                text: `📘 *Fact:* ${res.data.text}`
            });

        } catch {
            sock.sendMessage(from, { text: "❌ Fact service unavailable." });
        }
    }
};
