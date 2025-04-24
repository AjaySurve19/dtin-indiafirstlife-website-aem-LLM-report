// Attach the functions to the window object to make them globally accessible
window.aesDecrypt = function (obj) {
    return JSON.parse(aes.decrypt(secretKey, obj));
};

window.dataAesDecrypt = function (obj) {
    return JSON.parse(dataAes.decrypt(obj));
};

window.aesEncrypt = function (obj) {
    return aes.encrypt(secretKey, JSON.stringify(obj));
};

window.dataAesEncrypt = function (obj) {
    return dataAes.encrypt(JSON.stringify(obj));
};

// Function to sanitize input to prevent HTML injection (escape unsafe characters)
export function sanitizeInput(input) {
    if (typeof input !== 'string') return input;

    // Replace special characters with HTML entities
    return input
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/`/g, '&#96;');  // Escape backticks
}

// Function to retrieve and sanitize query parameters
export function getSanitizedQueryParam(paramName) {
    const urlParams = new URLSearchParams(window.location.search);
    const paramValue = urlParams.get(paramName);

    return sanitizeInput(paramValue);  // Sanitize the query parameter before using it
}