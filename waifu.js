module.exports = {
    name: "waifu",

    run: async ({ sock, msg }) => {
        const res = await fetch("https://api.waifu.pics/sfw/waifu");
        const data = await res.json();

        await sock.sendMessage(msg.key.remoteJid, {
            image: { url: data.url },
            caption: "Here is your waifu 💗"
        });
    }
};
