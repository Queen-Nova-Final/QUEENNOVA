// src/commands/security/addbad.js
const Moderation = require("../../lib/moderation");
const functions = require("../../lib/functions");
const settings = require("../../settings.js");

module.exports = {
    name: "addbad",
    owner: true,
    run: async ({ sock, msg, args, isOwner }) => {
        const from = msg.key.remoteJid;
        const word = args.join(" ").trim();

        const usage = `${settings.prefix}addbad <word>`;
        const example = `${settings.prefix}addbad badword`;

        if (!word) return sock.sendMessage(from, { text: functions.missingInput(isOwner, usage, example) });

        try {
            const ok = Moderation.addBadWord(word);
            if (ok) return sock.sendMessage(from, { text: settings.styled(`✅ Added bad word: ${word}`) });
            return sock.sendMessage(from, { text: settings.styled(`⚠️ That word is already in the bad list.`) });
        } catch (e) {
            return sock.sendMessage(from, { text: settings.styled(`❌ Error adding bad word: ${e.message}`) });
        }
    }
};	
