module.exports = {
  // BOT IDENTITY
  botName: "Queen Nova",
  ownerName: "Queen Nova",
  ownerNumber: "2349069341625", // digits only
  prefix: ".",
  mode: "public", // "public" or "private"

  // Flirty replies for owner
  flirtyReplies: [
    "Yes, my King? 😘",
    "I'm listening, handsome 💋",
    "Anything for you, love 😍",
    "Your wish is my command, babe 💖"
  ],

  // styled: used across the bot to format texts (preserve this function)
  styled(text) {
    return `*${text}*`;
  },

  // helper to normalize JIDs and phone numbers to digits-only for owner checks
  normalizeNumber(input) {
    if (!input) return "";
    // accept forms: 2349069341625@s.whatsapp.net, 2349069341625:2@s.whatsapp.net, +2349069341625, 2349069341625
    const s = String(input);
    // strip @... and :... parts
    const beforeAt = s.split("@")[0];
    const beforeColon = beforeAt.split(":")[0];
    // remove non-digit characters
    return beforeColon.replace(/\D/g, "");
  }
};