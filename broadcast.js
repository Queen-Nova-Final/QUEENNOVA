module.exports = {
    name: "broadcast",
    owner: true,

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        const text = args.join(" ");

        if (!text)
            return await sock.sendMessage(from, { text: "📢 Provide a broadcast message." });

        let chats = await sock.groupFetchAllParticipating();
        let groups = Object.keys(chats);

        for (let id of groups) {
            await sock.sendMessage(id, { text: `📢 *Broadcast*: ${text}` });
        }

        await sock.sendMessage(from, { text: "✅ Broadcast sent to all groups." });
    }
};
