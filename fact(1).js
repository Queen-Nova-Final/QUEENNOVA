// src/commands/fun/fact.js
const functions = require("../../lib/functions");
const settings = require("../../settings.js");
// no import needed — Node already has global fetch

module.exports = {
    name: "fact",
    owner: false,

    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        try {
            // free API: uselessfacts
            const res = await fetch("https://uselessfacts.jsph.pl/random.json?language=en");
            const j = await res.json();
            const fact = j.text || "Could not fetch a fact right now.";
            await sock.sendMessage(from, { text: `🧠 Random Fact:\n\n${fact}` });
        } catch (e) {
            console.error("fact error:", e);
            await sock.sendMessage(from, { text: settings.styled("❌ Could not fetch a fact right now.") });
        }
    }
};
