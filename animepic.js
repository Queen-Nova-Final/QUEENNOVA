module.exports = {
    name: "animepic",

    run: async ({ sock, msg }) => {
        const res = await fetch("https://api.waifu.pics/sfw/neko");
        const data = await res.json();

        await sock.sendMessage(msg.key.remoteJid, {
            image: { url: data.url },
            caption: "Here you go 😻"
        });
    }
};
