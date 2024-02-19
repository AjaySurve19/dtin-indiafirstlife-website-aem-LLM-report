var secretKey = "d6163f0659cfe4196dc03c2c29aab06f10cb0a79cdfc74a45da2d72358712e80";

function IFLEncryption() {
    var _keySize = 256;
    var _ivSize = 128;
    var _iterationCount = 100;
    function generateKey(salt, passPhrase) {
        return CryptoJS.PBKDF2(passPhrase, CryptoJS.enc.Hex.parse(salt), {
            keySize: _keySize / 32,
            iterations: _iterationCount
        });
    }

    function encryptWithIvSalt(salt, iv, passPhrase, plainText) {
        var key = generateKey(salt, passPhrase);
        var encrypted = CryptoJS.AES.encrypt(plainText, key, { iv: CryptoJS.enc.Hex.parse(iv) });
        return encrypted.ciphertext.toString(CryptoJS.enc.Base64);
    }

    function decryptWithIvSalt(salt, iv, passPhrase, cipherText) {
        var key = generateKey(salt, passPhrase);
        var cipherParams = CryptoJS.lib.CipherParams.create({
            ciphertext: CryptoJS.enc.Base64.parse(cipherText)
        });
        var decrypted = CryptoJS.AES.decrypt(cipherParams, key, { iv: CryptoJS.enc.Hex.parse(iv) });
        return decrypted.toString(CryptoJS.enc.Utf8);
    }

    function encrypt(passPhrase, plainText) {
        var iv = CryptoJS.lib.WordArray.random(_ivSize / 8).toString(CryptoJS.enc.Hex);
        var salt = CryptoJS.lib.WordArray.random(_keySize / 8).toString(CryptoJS.enc.Hex);
        var cipherText = encryptWithIvSalt(salt, iv, passPhrase, plainText);
        return salt + iv + cipherText;
    }

    function decrypt(passPhrase, cipherText) {
        var ivLength = _ivSize / 4;
        var saltLength = _keySize / 4;
        var salt = cipherText.substr(0, saltLength);
        var iv = cipherText.substr(saltLength, ivLength);
        var encrypted = cipherText.substring(ivLength + saltLength);
        var decrypted = decryptWithIvSalt(salt, iv, passPhrase, encrypted);
        return decrypted;
    }

    function getKeySize() {
        return _keySize;
    }

    function setKeySize(value) {
        _keySize = value;
    }

    function getIterationCount() {
        return _iterationCount;
    }

    function setIterationCount(value) {
        _iterationCount = value;
    }

    return {
        encrypt: encrypt,
        decrypt: decrypt,
        getKeySize: getKeySize,
        setKeySize: setKeySize,
        getIterationCount: getIterationCount,
        setIterationCount: setIterationCount
    };
}
var aes = new IFLEncryption();