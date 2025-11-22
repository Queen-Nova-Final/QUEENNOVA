// ===== file: src/lib/messaging.js =====
/**
 * Central messaging helpers:
 * - missingInputReply: owner flirty vs mortal
 * - isOwner helper
 *
 * Minimal comments (why).
 */

const settings = require("../settings.js");

/**
 * Normalize JID or number to digits only (no "@..." and remove non-digits).
 * Examples:
 *  - "2348012345678@s.whatsapp.net" -> "2348012345678"
 *  - "+2348012345678" -> "2348012345678"
 */
function normalizeNumber(x) {
  if (!x) return "";
  // strip JID portion after "@"
  const beforeAt = String(x).split("@")[0];
  // remove anything not a digit
  return beforeAt.replace(/[^\d]/g, "");
}

/**
 * Check whether a sender is owner.
 * Accepts sender JID (or number), checks against settings.ownerNumber or settings.owner array.
 */
function isOwner(sender) {
  if (!sender) return false;
  const senderNorm = normalizeNumber(sender);

  // Accept either settings.ownerNumber (string) or settings.owner (string/array)
  let owners = [];

  if (settings) {
    if (Array.isArray(settings.ownerNumber)) owners = settings.ownerNumber.slice();
    else if (typeof settings.ownerNumber === "string" && settings.ownerNumber.trim()) owners = [settings.ownerNumber];
    else if (Array.isArray(settings.owner)) owners = settings.owner.slice();
    else if (typeof settings.owner === "string" && settings.owner.trim()) owners = [settings.owner];
  }

  // Normalize owner entries
  const ownerNorm = owners.map(normalizeNumber).filter(Boolean);

  // if no configured owners, false
  if (!ownerNorm.length) return false;

  // allow matching by suffix (end) to tolerate different formatting
  return ownerNorm.some(o => senderNorm.endsWith(o));
}

/**
 * Reply when command is missing expected arguments.
 * If sender is owner, send flirty owner-style message; otherwise send general missing input message.
 *
 * Usage:
 *   await missingInputReply(sock, from, quoted, usageExample, sender);
 */
async function missingInputReply(sock, from, quoted, usageExample, sender) {
  const ownerFlag = isOwner(sender);
  if (ownerFlag) {
    return await sock.sendMessage(from, {
      text: `My King… you forgot something 😘\nUsage: ${usageExample}\nExample: ${usageExample}`
    }, { quoted });
  } else {
    return await sock.sendMessage(from, {
      text: `❗ Missing input.\nUsage: ${usageExample}\nExample: ${usageExample}`
    }, { quoted });
  }
}

module.exports = {
  isOwner,
  missingInputReply
};