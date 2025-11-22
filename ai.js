const axios = require("axios");

module.exports = {
    name: "ai",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const prompt = args.join(" ");

        if (!prompt)
            return sock.sendMessage(from, { text: "❗ Provide a message.\nExample: ai Who is Queen Nova?" });

        try {
            const res = await axios.post("https://api.ainc.cloud/chat/completions", {
                model: "gpt-2",
                messages: [{ role: "user", content: prompt }]
            });

            const reply = res.data.choices[0].message.content;

            sock.sendMessage(from, { text: reply });

        } catch (err) {
            sock.sendMessage(from, { text: "❌ AI Error: Service unavailable." });
        }
    }
};
