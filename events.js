module.exports = (sock) => {

    // FIXED: Prevent undefined message error
    sock.ev.on("messages.upsert", async ({ messages }) => {
        const msg = messages[0]

        if (!msg || !msg.key || !msg.key.remoteJid) return

        const from = msg.key.remoteJid
        const isGroup = from.endsWith("@g.us")

        try {
            // Your logic can be added here
        } catch (err) {
            console.log("❌ Error in message handler:", err)
        }
    })

    // FIXED: Prevent presence handler crash
    sock.ev.on("presence.update", async (presence) => {
        if (!presence || !presence.id) return
    })

    // FIXED: Messages.update earlier caused crashes
    sock.ev.on("messages.update", (updates) => {
        for (const update of updates) {
            if (!update.key) continue
            if (!update.key.remoteJid) continue

            // Optional update handling
        }
    })

}