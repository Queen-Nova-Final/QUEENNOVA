module.exports = {
    name: "groupopen",
    admin: true,

    run: async ({ sock, msg }) => {
        const from = msg.key.remoteJid;

        await sock.groupSettingUpdate(from, "not_announcement"); 
        sock.sendMessage(from, { text: "🔓 Group opened — members can send messages." });
    }
};
