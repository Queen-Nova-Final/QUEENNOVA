// src/lib/menus.js
// Small persistent store used by o2 commands (autoview, autoreact, etc).
// Stores JSON at src/db/menus.json and exposes simple helpers.

const fs = require("fs");
const path = require("path");

const DB_DIR = path.join(__dirname, "..", "db");
const MENUS_FILE = path.join(DB_DIR, "menus.json");

// ensure db dir exists
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

function readJSON(file, defaultValue) {
    try {
        if (!fs.existsSync(file)) return defaultValue;
        const raw = fs.readFileSync(file, "utf8");
        return JSON.parse(raw || "null") || defaultValue;
    } catch (e) {
        console.error("menus.readJSON error:", e);
        return defaultValue;
    }
}

function writeJSON(file, data) {
    try {
        fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
    } catch (e) {
        console.error("menus.writeJSON error:", e);
    }
}

let store = readJSON(MENUS_FILE, {});

// API
module.exports = {
    // get chat-level object
    get(chatId) {
        return store[chatId] || {};
    },

    // set key/value for a chat
    set(chatId, key, value) {
        if (!store[chatId]) store[chatId] = {};
        store[chatId][key] = value;
        writeJSON(MENUS_FILE, store);
        return true;
    },

    // delete a key for a chat
    del(chatId, key) {
        if (store[chatId] && store[chatId][key] !== undefined) {
            delete store[chatId][key];
            writeJSON(MENUS_FILE, store);
            return true;
        }
        return false;
    },

    // get boolean toggle
    getToggle(chatId, key, fallback = false) {
        const v = (store[chatId] && store[chatId][key]);
        return v === undefined ? fallback : !!v;
    },

    // return deep copy of store
    all() {
        return JSON.parse(JSON.stringify(store));
    },

    // save immediately
    save() {
        writeJSON(MENUS_FILE, store);
    }
};