function dataEncrypt() {

    function encryptFn(str) {
        const key = CryptoJS.enc.Utf8.parse('tokentokentokentokentokentokenwe');
        const iv = CryptoJS.enc.Utf8.parse('encryptionIntVec');
        // Text to be encrypted
        const encrypted = CryptoJS.AES.encrypt(str, key, { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 });
        console.log('Encrypted:', encrypted.toString());
        return encrypted.toString();
    }

    function decryptFn(str) {
        const key = CryptoJS.enc.Utf8.parse('tokentokentokentokentokentokenwe');
        const iv = CryptoJS.enc.Utf8.parse('encryptionIntVec');
        const decrypted = CryptoJS.AES.decrypt(str, key, { iv: iv, mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }).toString(CryptoJS.enc.Utf8);
        return decrypted;
    }

    return {
        encrypt: encryptFn,
        decrypt: decryptFn,
    };
}


var dataAes = new dataEncrypt();