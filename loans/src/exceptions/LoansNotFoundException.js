class LoansNotFoundException extends Error {
  constructor(message) {
    super(message);
    this.name = "LoansNotFoundException";
    this.httpStatusCode = 404;
  }
}

module.exports = { LoansNotFoundException };
