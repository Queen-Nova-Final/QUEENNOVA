// src/commands/o2/antibad.js
// If your file originally lives at src/commands/security/antibad.js, adjust path accordingly.
// This file toggles antibad for a chat (owner-only per original repo)

const functions = require("../../lib/functions");
const menus = require("../../lib/menus");
const settings = require("../../settings.js");

module.exports = {
    name: "antibad",
    owner: true,
    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        const usage = `${settings.prefix}antibad on|off`;
        const example = `${settings.prefix}antibad on`;

        if (!args || !args[0]) {
            return sock.sendMessage(from, { text: functions.missingInput(isOwner, usage, example) });
        }

        const mode = args[0].toLowerCase();
        if (!["on", "off"].includes(mode)) {
            return sock.sendMessage(from, { text: functions.missingInput(isOwner, usage, example) });
        }

        const setTo = mode === "on";
        // Use menus store to persist toggles per chat
        menus.set(from, "antibad", setTo);
        await sock.sendMessage(from, {
            text: settings.styled(`Antibad is now ${setTo ? "✅ enabled" : "❌ disabled"} for this chat.`)
        });
    }
};
