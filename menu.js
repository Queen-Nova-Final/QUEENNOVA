const config = require("../../settings.js");

module.exports = {
    name: "menu",
    owner: false,

    run: async ({ sock, msg, commands }) => {
        const from = msg.key.remoteJid;
        const prefix = config.prefix;

        // uptime
        const os = require("os");
        const format = (sec) => {
            const h = Math.floor(sec / 3600);
            const m = Math.floor((sec % 3600) / 60);
            const s = Math.floor(sec % 60);
            return `${h}h ${m}m ${s}s`;
        };
        const uptime = format(os.uptime());

        const ramUsage = `${((os.totalmem() - os.freemem()) / 1024 / 1024).toFixed(1)} MB`;
        const cpuUsage = os.loadavg ? os.loadavg()[0].toFixed(2) : "N/A";
        const totalCommands = commands ? Object.keys(commands).length : "N/A";

        const caption = `
╔════ 𝙎𝙮𝙨𝙩𝙚𝙢 𝙎𝙩𝙖𝙩𝙪𝙨 ═══╗
  ➤ 𝙎𝙩𝙖𝙩𝙪𝙨: 𝘼𝙡𝙞𝙫𝙚 🟢
  ➤ 𝙈𝙤𝙙𝙚: ${config.mode}
  ➤ 𝙐𝙥𝙩𝙞𝙢𝙚: ${uptime}
  ➤ 𝙍𝘼𝙈: ${ramUsage}
  ➤ 𝘾𝙋𝙐: ${cpuUsage}
  ➤ 𝙏𝙤𝙩𝙖𝙡 𝘾𝙤𝙢𝙢𝙖𝙣𝙙𝙨: ${totalCommands}
  ➤ 𝘽𝙤𝙩 𝙋𝙧𝙚𝙛𝙞𝙭: ${prefix}
╚═════════════════╝


╔═════════════════╗
       𝙌𝙐𝙀𝙀𝙉 <> 𝙉𝙊𝙑𝘼 𝙑1  
      𝙀𝙡𝙞𝙩𝙚 𝙍𝙤𝙮𝙖𝙡 𝘼𝙄 𝙎𝙮𝙨𝙩𝙚𝙢

    𝙈𝙤𝙙𝙚: ${config.mode}  

     𝙋𝙧𝙚𝙛𝙞𝙭: ${prefix}
╚═════════════════╝


╔─❖ 𝙊𝙬𝙣𝙚𝙧 𝘾𝙤𝙢𝙢𝙖𝙣𝙙𝙨 ❖─╗
  ➤ ${prefix}restart
  ➤ ${prefix}shutdown
  ➤ ${prefix}broadcast
  ➤ ${prefix}promote
  ➤ ${prefix}demote
  ➤ ${prefix}block
  ➤ ${prefix}unblock
  ➤ ${prefix}setprefix
╚─────────────────╝

╔─── ❖ 𝘼𝙄 𝙁𝙚𝙖𝙩𝙪𝙧𝙚𝙨 ❖ ───╗
  ➤ ${prefix}ai
  ➤ ${prefix}img
  ➤ ${prefix}animeai
  ➤ ${prefix}quote
  ➤ ${prefix}fact
╚─────────────────╝

╔── ❖ 𝘿𝙤𝙬𝙣𝙡𝙤𝙖𝙙𝙚𝙧𝙨 ❖ ──╗
  ➤ ${prefix}ytmp3
  ➤ ${prefix}ytmp4
  ➤ ${prefix}play
  ➤ ${prefix}tiktok
  ➤ ${prefix}ig
  ➤ ${prefix}fb
╚─────────────────╝

╔── ❖ 𝙄𝙢𝙖𝙜𝙚 𝙏𝙤𝙤𝙡𝙨 ❖ ───╗
  ➤ ${prefix}sticker
  ➤ ${prefix}toimg
  ➤ ${prefix}tourl
  ➤ ${prefix}waifu
  ➤ ${prefix}animepic
  ➤ ${prefix}wallpaper
╚─────────────────╝

╔─❖𝙁𝙪𝙣 & 𝙀𝙣𝙩𝙚𝙧𝙩𝙖𝙞𝙣𝙢𝙚𝙣𝙩❖╗
  ➤ ${prefix}meme
  ➤ ${prefix}joke
  ➤ ${prefix}quote
  ➤ ${prefix}fact
  ➤ ${prefix}weather
  ➤ ${prefix}news
╚─────────────────╝

╔─── ❖ 𝙐𝙩𝙞𝙡𝙞𝙩𝙞𝙚𝙨 ❖ ─────╗
  ➤ ${prefix}ping
  ➤ ${prefix}uptime
  ➤ ${prefix}status
  ➤ ${prefix}owner
  ➤ ${prefix}about
╚─────────────────╝

╔─❖𝙎𝙚𝙘𝙪𝙧𝙞𝙩𝙮 𝘾𝙤𝙣𝙩𝙧𝙤𝙡𝙨❖─╗
  ➤ ${prefix}antilink on/off
  ➤ ${prefix}antispam on/off
  ➤ ${prefix}antibad on/off
  ➤ ${prefix}addbadword <word>
  ➤ ${prefix}delbadword <word>
  ➤ ${prefix}listbadword
  ➤ ${prefix}warns <@user>
  ➤ ${prefix}clearwarn <@user>
  ➤ ${prefix}resetwarns
  ➤ ${prefix}kick
  ➤ ${prefix}add
  ➤ ${prefix}group open
  ➤ ${prefix}group close
  ➤ ${prefix}mode private
  ➤ ${prefix}mode public
╚─────────────────╝

𝙌𝙐𝙀𝙀𝙉 𝙉𝙊𝙑𝘼 - 𝙀𝙡𝙞𝙩𝙚 𝙍𝙤𝙮𝙖𝙡 𝘼𝙄 𝙎𝙮𝙨𝙩𝙚𝙢
        `;

        await sock.sendMessage(from, {
            image: { url: "./media/queenova.png" },
            caption
        });
    }
};
