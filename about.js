module.exports = {
    name: "about",

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;

        sock.sendMessage(from, { 
            text:
`👑 *Queen Nova V1*
Royal Smooth Elite AI Bot
Dark Fantasy Core • Stable • Optimized`
        });
    }
};
