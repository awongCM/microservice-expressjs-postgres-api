const {
  UnauthorizedAccessException,
} = require("./UnauthorizedAccessException");
const {
  LoansAlreadyExistsException,
} = require("./LoansAlreadyExistsException");
const { LoansNotFoundException } = require("./LoansNotFoundException");
const { ValidationException } = require("./ValidationException");

module.exports = {
  UnauthorizedAccessException,
  LoansAlreadyExistsException,
  LoansNotFoundException,
  ValidationException,
};
