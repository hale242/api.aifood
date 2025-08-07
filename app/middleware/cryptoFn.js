const crypto = require("crypto");
const config = require("../config/auth.config");
const algorithm = "aes-256-cbc";
const secretKey = Buffer.from(config.privateKey, "hex");
const iv = Buffer.from(config.publicKey, "hex");

// const secretKey = crypto.randomBytes(32);
// const iv = crypto.randomBytes(16);

const encrypt = (text) => {
  const cipher = crypto.createCipheriv(algorithm, secretKey, iv);

  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return encrypted.toString("hex");
  // return {
  //   iv: iv.toString("hex"),
  //   content: encrypted.toString("hex"),
  // };
};

const decrypt = (hash) => {
  try {
    const decipher = crypto.createDecipheriv(
      algorithm,
      secretKey,
      Buffer.from(iv, "hex")
    );
//console.log(iv);
    const decrpyted = Buffer.concat([
      decipher.update(Buffer.from(hash, "hex")),
      decipher.final(),
    ]);

    return decrpyted.toString();
  } catch (error) {
    console.log("ErroFNdecrypt:", error.code);
    return "invalid";
  }
};

const cryptoFn = {
  encrypt: encrypt,
  decrypt: decrypt,
};
module.exports = cryptoFn;
