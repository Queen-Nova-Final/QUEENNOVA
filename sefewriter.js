const fs = require("fs");
const path = require("path");

function safeWriteSettings(settingsPath, settings) {
  // construct JS source preserving functions by embedding function.toString()
  const styledCode = typeof settings.styled === "function" ? settings.styled.toString() : "function(text){ return text; }";
  const flirty = Array.isArray(settings.flirtyReplies) ? JSON.stringify(settings.flirtyReplies, null, 2) : "[]";
  const content = `module.exports = {
  botName: ${JSON.stringify(settings.botName)},
  ownerName: ${JSON.stringify(settings.ownerName)},
  ownerNumber: ${JSON.stringify(settings.ownerNumber)},
  prefix: ${JSON.stringify(settings.prefix)},
  mode: ${JSON.stringify(settings.mode)},
  flirtyReplies: ${flirty},
  styled: ${styledCode},
  normalizeNumber: ${typeof settings.normalizeNumber === "function" ? settings.normalizeNumber.toString() : "function(s){ return String(s||'').replace(/\\D/g,''); }"}
};
`;
  fs.writeFileSync(settingsPath, content, "utf-8");
}

module.exports = { safeWriteSettings };