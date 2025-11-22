const path = require("path");
const settingsPath = path.join(__dirname, "..", "..", "settings.js");
const settings = require(settingsPath);
const { safeWriteSettings } = require("../../lib/safeWriter");

module.exports = {
    name: "setprefix",
    owner: true,

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;

        if (!args[0]) {
            await sock.sendMessage(from, { text: settings.styled("💠 Provide a new prefix.") });
            return;
        }

        settings.prefix = args[0];

        try {
          safeWriteSettings(settingsPath, settings);
          await sock.sendMessage(from, { text: settings.styled(`Prefix updated to: ${args[0]}`) });
        } catch (e) {
          console.error("Failed to write settings:", e);
          await sock.sendMessage(from, { text: settings.styled("❌ Failed to update prefix.") });
        }
    }
};