module.exports = {
    name: "wallpaper",

    run: async ({ sock, msg }) => {
        const res = await fetch("https://api.waifu.pics/sfw/wallpaper");
        const data = await res.json();

        await sock.sendMessage(msg.key.remoteJid, {
            image: { url: data.url },
            caption: "Your anime wallpaper 🌌"
        });
    }
};
