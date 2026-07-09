const {
  getTokenFromEmailAndPassword,
  registerUser,
} = require("./authService");
const { getCustomerById } = require("./customerService");

module.exports = {
  getTokenFromEmailAndPassword,
  registerUser,
  getCustomerById,
};
