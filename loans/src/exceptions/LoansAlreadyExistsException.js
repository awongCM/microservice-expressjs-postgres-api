class LoansAlreadyExistsException extends Error {
  constructor(message) {
    super(message);
    this.name = "LoansAlreadyExistsException";
    this.httpStatusCode = 409;
  }
}

module.exports = { LoansAlreadyExistsException };
