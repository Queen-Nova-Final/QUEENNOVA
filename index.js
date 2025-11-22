// index.js
// Root: QueenNova-Bot/index.js
// Main bootstrap for the bot using @whiskeysockets/baileys

const {
  default: makeWASocket,
  useMultiFileAuthState,
  Browsers,
  fetchLatestBaileysVersion,
  DisconnectReason,
  makeInMemoryStore
} = require("@whiskeysockets/baileys");

const qrcode = require("qrcode-terminal");
const path = require("path");
const fs = require("fs");

// Local handlers
const MessageHandler = require("./src/handler/message.js");
const EventsHandlerLoader = require("./src/handler/events.js");

// Ensure auth dir exists
const authDir = path.resolve("./auth");
if (!fs.existsSync(authDir)) fs.mkdirSync(authDir, { recursive: true });

async function connectBot() {
  try {
    // Load multi-file auth state (dev-friendly)
    const { state, saveCreds } = await useMultiFileAuthState(authDir);

    // Get latest WA web version (optional) — helpful to stay compatible
    let version = undefined;
    try {
      const res = await fetchLatestBaileysVersion();
      if (res && res.version) version = res.version;
    } catch (e) {
      // If fetch fails, fall back to undefined (Baileys will pick a default)
      console.warn("fetchLatestBaileysVersion failed, continuing with default version");
    }

    // Create the socket
    const sock = makeWASocket({
      auth: state,
      printQRInTerminal: false, // we'll print QR with qrcode-terminal manually
      browser: Browsers.macOS("QueenNova-Bot"),
      version,
      // logger: P({ level: "debug" }) // optionally add a logger from @whiskeysockets/baileys if desired
    });

    // print QR code to terminal when generated
    sock.ev.on("connection.update", (update) => {
      const { connection, lastDisconnect, qr } = update;

      if (qr) {
        // Print QR in small terminal
        try {
          qrcode.generate(qr, { small: true });
        } catch (e) {
          console.log("QR code (open the terminal that supports unicode):", qr);
        }
      }

      if (connection === "open") {
        console.log("✅ WhatsApp Bot Connected!");
      }

      if (connection === "close") {
        console.log("❌ Connection closed.");
        if (lastDisconnect && lastDisconnect.error) {
          const { statusCode } = (lastDisconnect.error.output || {}).statusCode || {};
          console.log("Disconnect reason statusCode:", statusCode);
        }
        console.log("Reconnecting...");
        // small delay before reconnect
        setTimeout(connectBot, 2000);
      }
    });

    // Wire credentials save
    sock.ev.on("creds.update", saveCreds);

    // Load event watcher helpers (if module exports a loader)
    try {
      // src/handler/events.js exports a function that accepts sock
      EventsHandlerLoader(sock);
    } catch (err) {
      console.warn("Events handler loader failed to initialize:", err);
    }

    // Hook message handler
    sock.ev.on("messages.upsert", async (data) => {
      // messages.upsert is already handled by src/handler/events.js in many setups,
      // but we keep a fallback to call MessageHandler directly if needed.
      const messages = data.messages || (data && data.messages);
      if (!messages || !messages.length) return;
      for (const msg of messages) {
        // Skip status or system messages
        if (!msg || !msg.key) continue;
        try {
          await MessageHandler(sock, msg);
        } catch (e) {
          console.error("Error in MessageHandler:", e);
        }
      }
    });

    return sock;
  } catch (err) {
    console.error("Failed to start bot:", err);
    // attempt restart after delay
    setTimeout(connectBot, 3000);
  }
}

connectBot();