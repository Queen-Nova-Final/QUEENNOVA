const settings = require("../../settings");

module.exports = {
    name: "flirt",

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        const sender = msg.sender || msg.participant;

        if (sender.split("@")[0] !== settings.ownerNumber)
            return sock.sendMessage(from, {
                text: "❗ This command is for my love only 💋"
            });

        const reply =
            settings.flirtyReplies[
                Math.floor(Math.random() * settings.flirtyReplies.length)
            ];

        await sock.sendMessage(from, { text: reply });
    }
};
