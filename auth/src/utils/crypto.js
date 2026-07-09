const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const passwordSalt = process.env.JWT_SALT;

const sha512 = function (password, salt) {
  const hash = crypto.createHmac("sha512", salt);
  hash.update(password);
  const value = hash.digest("hex");
  return {
    salt: salt,
    passwordHash: value,
  };
};

const getSaltHashPassword = (password) => {
  return sha512(password, passwordSalt);
};

const verifyPassword = (password, hashedPassword) => {
  return sha512(password, passwordSalt).passwordHash === hashedPassword;
};

const getJWTToken = (payload) => {
  return jwt.sign(payload, passwordSalt, { expiresIn: "2y" });
};

module.exports = {
  getSaltHashPassword,
  verifyPassword,
  getJWTToken,
};
