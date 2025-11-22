const path = require("path");
const settingsPath = path.join(__dirname, "..", "..", "settings.js");
const settings = require(settingsPath);
const { safeWriteSettings } = require("../../lib/safeWriter");

module.exports = {
    name: "mode",
    owner: true,

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const option = args[0];

        if (!option || !["private", "public"].includes(option.toLowerCase()))
            return sock.sendMessage(from, {
                text: "⚙️ Usage: mode <private/public>"
            });

        settings.mode = option.toLowerCase();

        try {
          safeWriteSettings(settingsPath, settings);
          await sock.sendMessage(from, {
              text: `🔧 Mode updated to *${option.toUpperCase()}*`
          });
        } catch (e) {
          console.error("Failed to write settings:", e);
          await sock.sendMessage(from, { text: "❌ Failed to update mode." });
        }
    }
};