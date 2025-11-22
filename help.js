module.exports = {
    name: "help",

    run: async ({ sock, msg, prefix, commands }) => {
        const from = msg.key.remoteJid;

        let list = '';
        commands.forEach((cmd, name) => {
            list += `• ${prefix}${name}\n`;
        });

        sock.sendMessage(from, {
            text:
`📘 *Help Menu*
Here are all available commands:

${list}

Use *${prefix}menu* for categories.`
        });
    }
};
