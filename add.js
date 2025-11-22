module.exports = {
    name: "add",
    admin: true,

    run: async ({ sock, msg, args }) => {
        const from = msg.key.remoteJid;
        let number = args[0];

        if (!number)
            return sock.sendMessage(from, { text: "❌ Provide a phone number to add." });

        if (!number.includes("@s.whatsapp.net"))
            number = number + "@s.whatsapp.net";

        await sock.groupParticipantsUpdate(
            from,
            [number],
            "add"
        );

        await sock.sendMessage(from, { 
            text: `➕ User added successfully.` 
        });
    }
};
