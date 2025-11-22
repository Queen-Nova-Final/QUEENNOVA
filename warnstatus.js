const Moderation = require("../../lib/moderation");
const settings = require("../../settings.js");

module.exports = {
    name: "warnstatus",
    admin: true, // allow admins to check; owner can too
    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const m = msg.message?.extendedTextMessage;
        let target = args[0];

        if (!m?.contextInfo?.mentionedJid && !target) {
            return sock.sendMessage(from, { text: "Usage: warnstatus @user or warnstatus <number@whatsapp.net>" });
        }

        if (m?.contextInfo?.mentionedJid) target = m.contextInfo.mentionedJid[0];

        const warns = Moderation.getWarns(target);
        if (!warns || warns.length === 0) {
            return sock.sendMessage(from, { text: "No active warns for that user." });
        }

        return sock.sendMessage(from, { text: `Warns: ${warns.length}\nDetails:\n${warns.map((w,i)=>`${i+1}. ${new Date(w.ts).toLocaleString()}`).join("\n")}`});
    }
};
