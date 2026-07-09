class AccountNotFoundException extends Error {
  constructor(message) {
    super(message);
    this.name = "AccountNotFoundException";
    this.httpStatusCode = 404;
  }
}

module.exports = { AccountNotFoundException };
