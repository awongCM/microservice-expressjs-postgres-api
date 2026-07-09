const {
  UnauthorizedAccessException,
} = require("./UnauthorizedAccessException");
const {
  LoansAlreadyExistsException,
} = require("./LoansAlreadyExistsException");
const { LoansNotFoundException } = require("./LoansNotFoundException");

module.exports = {
  UnauthorizedAccessException,
  LoansAlreadyExistsException,
  LoansNotFoundException,
};
