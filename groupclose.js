module.exports = {
    name: "groupclose",
    admin: true,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;

        await sock.groupSettingUpdate(from, "announcement"); 
        sock.sendMessage(from, { text: "🔒 Group closed — only admins can send messages." });
    }
};
