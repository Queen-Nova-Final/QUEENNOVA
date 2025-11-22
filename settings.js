// ===== FILE: src/config/settings.js (new file) =====
/*
 Minimal config override (safe). If src/settings.js exists, that will be used by the bot.
 This file was empty originally; filled minimal exports to avoid require errors.
*/
module.exports = {
  botName: "Queen Nova",
  ownerName: "Queen Nova",
  ownerNumber: "234XXXXXXXXXX", // <- Set your number with country code before running
  prefix: "!",
  mode: "public",
  styled(text) {
    // optional stylizer used by handler; keep simple
    return `*${text}*`;
  }
};
