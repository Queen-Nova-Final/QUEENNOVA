// src/lib/functions.js
const settings = require("../settings.js");

module.exports.missingInput = function (isOwner, usage, example) {

    if (isOwner) {
        return `
My King… you forgot something again 😘  
Here, let me guide you:

• ${usage}

Example:
${example}
        `;
    }

    return `
❗ Missing input.
Usage: ${usage}

Example:
${example}
    `;
};

module.exports.uploadImage = async function (buffer) {
    // placeholder: implement your upload method or keep existing one
    // return an URL string after uploading buffer.
    throw new Error("uploadImage not implemented");
};
