// ===== FIXED FILE: src/lib/moderation.js =====
// Provides warn/block moderation and a full processMessage()

const fs = require("fs");
const path = require("path");

const DB_DIR = path.join(__dirname, "..", "db");
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

const WARNS_FILE = path.join(DB_DIR, "warns.json");

let warns = {};
try {
  if (fs.existsSync(WARNS_FILE)) {
    warns = JSON.parse(fs.readFileSync(WARNS_FILE, "utf8") || "{}");
  }
} catch (e) {
  warns = {};
}

function saveWarns() {
  try {
    fs.writeFileSync(WARNS_FILE, JSON.stringify(warns, null, 2));
  } catch {}
}

const BAD_WORDS = [
  "fuck",
  "bitch",
  "asshole",
  "nigga",
  "porn",
  "dick",
  "pussy",
  "sex"
];

module.exports = {
  blocked: new Set(),

  isBlocked(jid) {
    return this.blocked.has(jid);
  },

  addBlock(jid) {
    this.blocked.add(jid);
    return true;
  },

  removeBlock(jid) {
    this.blocked.delete(jid);
    return true;
  },

  addWarn(jid) {
    warns[jid] = (warns[jid] || 0) + 1;
    saveWarns();
    return warns[jid];
  },

  getWarns(jid) {
    return warns[jid] || 0;
  },

  clearWarns(jid) {
    delete warns[jid];
    saveWarns();
  },

  /**
   * MAIN FUNCTION: process moderation for each message
   */
  async processMessage(sock, msg, db) {
    const from = msg.key.remoteJid;
    const text =
      msg.message?.conversation ||
      msg.message?.extendedTextMessage?.text ||
      "";

    if (!text) return false;

    const settings = require("../settings.js");
    const isOwner = from.includes(settings.ownerNumber);

    if (isOwner) return false;

    const lowered = text.toLowerCase();
    const containsBad = BAD_WORDS.some((b) => lowered.includes(b));
    if (!containsBad) return false;

    const warn = this.addWarn(from);

    if (warn < 3) {
      await sock.sendMessage(from, {
        text: `⚠️ *Warning ${warn}/3*\nBad word detected. Stop using abusive words.`
      });
      return true;
    }

    // exceeded limit
    this.addBlock(from);

    await sock.sendMessage(from, {
      text: `⛔ *You have been blocked due to repeated violations.*`
    });

    try {
      await sock.updateBlockStatus(from, "block");
    } catch {}

    return true;
  }
};
