const fs = require("fs");
const os = require("os");
const path = require("path");
const ytdl = require("ytdl-core");
const { spawn } = require("child_process");
const Settings = require("../../settings.js");

function findFFmpeg() {
  // prefer system ffmpeg
  const candidates = ["ffmpeg"];
  // Termux common path
  if (process.env.HOME && process.env.HOME.includes("/data/data/com.termux")) {
    candidates.unshift("/data/data/com.termux/files/usr/bin/ffmpeg");
  }
  for (const c of candidates) {
    try {
      const which = require("child_process").spawnSync(c, ["-version"], { stdio: "ignore" });
      if (which.status === 0 || which.status === null) return c;
    } catch (e) {
      // ignore
    }
  }
  return null;
}

module.exports = {
    name: "ytmp3",

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;

        if (!args[0])
            return sock.sendMessage(from, {
                text: "❗ Provide YouTube link.\nExample: ytmp3 https://youtu.be/xyz"
            });

        const url = args[0];
        const info = await ytdl.getInfo(url).catch(e=>{
          console.error("ytdl getInfo error",e);
          return null;
        });
        if (!info) return sock.sendMessage(from, { text: "❌ Failed to fetch video info." });

        const title = info.videoDetails.title.replace(/[^\w\s\-]/g,"").slice(0,100);
        const tmpFile = path.join(os.tmpdir(), `yt_${Date.now()}.mp3`);

        const ffmpeg = findFFmpeg();
        if (!ffmpeg) {
          return sock.sendMessage(from, { text: "❌ ffmpeg was not found. Install ffmpeg or provide a path in the bot settings." });
        }

        try {
          const audioStream = ytdl(url, { quality: "highestaudio" });
          const ffmpegProc = spawn(ffmpeg, [
            "-i", "pipe:0",
            "-vn",
            "-ar", "44100",
            "-ac", "2",
            "-b:a", "128k",
            "-f", "mp3",
            "pipe:1"
          ], { stdio: ["pipe", "pipe", "ignore"] });

          audioStream.pipe(ffmpegProc.stdin);

          const chunks = [];
          ffmpegProc.stdout.on("data", c => chunks.push(c));
          ffmpegProc.stdout.on("end", async () => {
            const buffer = Buffer.concat(chunks);
            try {
              await sock.sendMessage(from, { audio: buffer, mimetype: "audio/mpeg" });
            } catch (e) {
              console.error("Failed to send audio:", e);
              await sock.sendMessage(from, { text: "❌ Failed to send audio." });
            }
          });

          ffmpegProc.on("error", async (err) => {
            console.error("ffmpeg error", err);
            await sock.sendMessage(from, { text: "❌ ffmpeg processing failed." });
          });
        } catch (e) {
          console.error("ytmp3 error", e);
          await sock.sendMessage(from, { text: "❌ MP3 download failed." });
        }
    }
};