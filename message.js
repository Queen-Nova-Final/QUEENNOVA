const fs = require("fs");
const path = require("path");
const settings = require("../settings.js");
const { isOwner: helperIsOwner } = require("../lib/messaging");
const Moderation = require("../lib/moderation");

// dynamic commands loader
const commands = {};
const modulesPath = path.join(__dirname, "..", "commands");

// normalize helper
function normalizeNumber(input) {
  if (!input) return "";
  // strip @... and :... and non-digits
  const s = String(input);
  const beforeAt = s.split("@")[0];
  const beforeColon = beforeAt.split(":")[0];
  return beforeColon.replace(/\D/g, "");
}

function loadCommands() {
  if (!fs.existsSync(modulesPath)) return;
  const categories = fs.readdirSync(modulesPath);
  categories.forEach(category => {
    const categoryPath = path.join(modulesPath, category);
    if (!fs.lstatSync(categoryPath).isDirectory()) return;
    fs.readdirSync(categoryPath).forEach(file => {
      if (!file.endsWith(".js")) return;
      try {
        const cmd = require(path.join(categoryPath, file));
        if (cmd && cmd.name) {
          commands[cmd.name] = cmd;
        }
      } catch (e) {
        console.error("Failed to load command", file, e);
      }
    });
  });
}

// single export: message handler function
module.exports = async function handleMessage(sock, msg) {
  try {
    if (!msg || !msg.key || !msg.key.remoteJid) return;
    const from = msg.key.remoteJid;
    const isGroup = from.endsWith("@g.us");
    const sender = msg.key.participant || msg.key.remoteJid || "";
    const normalizedSender = normalizeNumber(sender);
    const ownerNormalized = settings.normalizeNumber
      ? settings.normalizeNumber(settings.ownerNumber)
      : normalizeNumber(settings.ownerNumber);

    // load commands on first run
    if (Object.keys(commands).length === 0) loadCommands();

    // extract message text (supports different message types)
    let body = "";
    if (msg.message.conversation) body = msg.message.conversation;
    else if (msg.message.extendedTextMessage && msg.message.extendedTextMessage.text) body = msg.message.extendedTextMessage.text;
    else if (msg.message.imageMessage && msg.message.imageMessage.caption) body = msg.message.imageMessage.caption;
    else if (msg.message.videoMessage && msg.message.videoMessage.caption) body = msg.message.videoMessage.caption;
    body = body || "";

    const isOwner = normalizedSender === ownerNormalized || normalizedSender === settings.ownerNumber.replace(/\D/g, "");
    const prefix = settings.prefix || ".";

    // Always allow owner even in private mode
    if (settings.mode === "private" && !isOwner) {
      // Reject non-owners in private mode
      await sock.sendMessage(from, { text: settings.styled ? settings.styled("🤖 Bot is in private mode. Only owner can use it.") : "Bot is in private mode." });
      return;
    }

    // If message is from owner and not a command, send flirty reply
    const isCommand = body.startsWith(prefix);
    if (!isCommand && isOwner) {
      try {
        const replies = Array.isArray(settings.flirtyReplies) ? settings.flirtyReplies : [];
        const reply = replies.length ? replies[Math.floor(Math.random() * replies.length)] : "Yes, my King 😘";
        await sock.sendMessage(from, { text: reply });
      } catch (e) {
        console.warn("Failed to send flirty reply:", e);
      }
      return;
    }

    if (!isCommand) return; // nothing to do

    // parse command and args
    const withoutPrefix = body.slice(prefix.length).trim();
    const parts = withoutPrefix.split(/\s+/);
    const cmdName = parts[0].toLowerCase();
    const args = parts.slice(1);

    const command = commands[cmdName];
    if (!command) {
      // unknown command
      return;
    }

    // owner-only enforcement
    if (command.owner === true && !isOwner) {
      return await sock.sendMessage(from, { text: settings.styled ? settings.styled("❌ Owner only command.") : "Owner only command." });
    }

    // moderation checks (placeholder)
    if (Moderation && typeof Moderation.check === "function") {
      const ok = await Moderation.check && await Moderation.check({ from, msg, isOwner });
      if (ok === false) return;
    }

    // execute command
    try {
      await command.run({ sock, msg, args, isOwner });
    } catch (err) {
      console.error("Command execution error:", err);
      try {
        await sock.sendMessage(from, { text: settings.styled ? settings.styled("⚠️ Command Error.") : "Command Error." });
      } catch (e) { console.error("Failed to send error notice:", e); }
    }

  } catch (err) {
    console.error("Message Handler Error:", err);
  }
};