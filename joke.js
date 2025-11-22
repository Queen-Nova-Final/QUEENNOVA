// src/commands/fun/joke.js
const functions = require("../../lib/functions");
const settings = require("../../settings.js");

module.exports = {
    name: "joke",
    owner: false,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;
        try {
            // free API: JokeAPI
            const res = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
            const j = await res.json();
            const joke = j.joke || "Couldn't fetch a joke right now.";
            await sock.sendMessage(from, { text: `😂 Joke:\n\n${joke}` });
        } catch (e) {
            console.error("joke error:", e);
            await sock.sendMessage(from, { text: settings.styled("❌ Could not fetch a joke right now.") });
        }
    }
};
