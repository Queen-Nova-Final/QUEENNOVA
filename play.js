// ===== file: src/commands/downloaders/play.js =====
/**
 * Play command — audio + thumbnail (document .mp3)
 * Uses yt-search + ytdl-core. No external stream packages.
 * Sends thumbnail then audio as document to avoid codec issues.
 */

const yts = require("yt-search");
const ytdl = require("ytdl-core");
const path = require("path");
const { isOwner, missingInputReply } = require("../../lib/messaging.js");
const settings = require("../../settings.js");

// === ADDED for mp3 conversion ===
const ffmpeg = require("fluent-ffmpeg");

// Use system ffmpeg available in Termux
ffmpeg.setFfmpegPath("/data/data/com.termux/files/usr/bin/ffmpeg");
// ===============================

function safeFileName(name) {
  return name.replace(/[/\\?%*:|"<>]/g, "_").slice(0, 180);
}

module.exports = {
  name: "play",
  alias: ["song", "mp3"],
  desc: "Play audio from YouTube (sends MP3)",
  owner: false,
  async run({ sock, msg, args, isOwner }) {
    const from = msg.key.remoteJid;
    const quoted = msg;
    const query = args.join(" ").trim();

    if (!query) return await sock.sendMessage(from, { text: "Provide a song name or link." }, { quoted });

    try {
      const sr = await yts(query);
      const video = sr.videos && sr.videos.length ? sr.videos[0] : null;
      if (!video) return await sock.sendMessage(from, { text: "No results found." }, { quoted });

      const title = video.title;
      const url = video.url;
      const author = video.author?.name || "Unknown";
      const duration = video.timestamp || "Unknown";
      const views = video.views || 0;
      const thumbnail = video.thumbnail;

      // send thumbnail + info
      const caption = `🎵 *${title}*\n👤 ${author}\n⏱ ${duration} • 👀 ${views}\n🔗 ${url}`;
      if (thumbnail) {
        try {
          await sock.sendMessage(from, { image: { url: thumbnail }, caption }, { quoted });
        } catch (e) {
          await sock.sendMessage(from, { text: caption }, { quoted });
        }
      } else {
        await sock.sendMessage(from, { text: caption }, { quoted });
      }

      // --- START: FIXED mp3 conversion via ffmpeg ---
      const incoming = ytdl(url, { filter: "audioonly", quality: "highestaudio" });

      const MAX_BYTES = 18 * 1024 * 1024; // 18 MB safety cap
      let total = 0;
      const chunks = [];

      const proc = ffmpeg(incoming)
        .audioBitrate(128)
        .format("mp3")
        .on("error", (err) => {
          console.error("ffmpeg error:", err);
        });

      const out = proc.pipe();

      await new Promise((resolve, reject) => {
        out.on("data", (c) => {
          chunks.push(c);
          total += c.length;
          if (total > MAX_BYTES) {
            reject(new Error("Audio too large"));
          }
        });
        out.on("end", resolve);
        out.on("error", reject);
      });

      const mp3Buffer = Buffer.concat(chunks);
      const filename = `${safeFileName(title)}.mp3`;

      await sock.sendMessage(from, {
        document: mp3Buffer,
        fileName: filename,
        mimetype: "audio/mpeg",
        caption: `📥 ${title}`
      }, { quoted });
      // --- END: FIXED mp3 conversion ---

    } catch (err) {
      console.error("play.js error:", err && err.stack ? err.stack : err);
      const ownerFlag = isOwner;
      if (ownerFlag) {
        await sock.sendMessage(from, { text: `My King… something...went wrong while fetching your song. Try again.` }, { quoted });
      } else {
        await sock.sendMessage(from, { text: `⚠️ Failed to fetch audio. Try again later.` }, { quoted });
      }
    }
  }
};