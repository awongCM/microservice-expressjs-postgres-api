class ValidationException extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationException";
    this.httpStatusCode = 400;
  }
}

module.exports = { ValidationException };
