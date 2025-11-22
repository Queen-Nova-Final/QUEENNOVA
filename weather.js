// src/commands/fun/weather.js
const functions = require("../../lib/functions");
const settings = require("../../settings.js");

module.exports = {
    name: "weather",
    owner: false,

    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        const usage = `${settings.prefix}weather <location>`;
        const example = `${settings.prefix}weather Lagos`;

        if (!args || !args.length) {
            return sock.sendMessage(from, { text: functions.missingInput(isOwner, usage, example) });
        }

        const loc = args.join(" ");
        try {
            // wttr.in is free and returns JSON with ?format=j1
            const url = `https://wttr.in/${encodeURIComponent(loc)}?format=j1`;
            const res = await fetch(url);
            const j = await res.json();
            // parse basic data
            const current = (j.current_condition && j.current_condition[0]) || null;
            const area = (j.nearest_area && j.nearest_area[0]) || null;
            if (!current) {
                return sock.sendMessage(from, { text: "❌ Could not fetch weather for that location." });
            }
            const body =
                `📍 Location: ${area && area.areaName ? area.areaName[0].value : loc}\n` +
                `🌡 Temp (C): ${current.temp_C}°C\n` +
                `Feels like: ${current.FeelsLikeC}°C\n` +
                `☁️ Weather: ${current.weatherDesc && current.weatherDesc[0] ? current.weatherDesc[0].value : 'N/A'}\n` +
                `💧 Humidity: ${current.humidity}%`;
            await sock.sendMessage(from, { text: body });
        } catch (e) {
            console.error("weather error:", e);
            await sock.sendMessage(from, { text: settings.styled("❌ Could not fetch weather right now.") });
        }
    }
};
