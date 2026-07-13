class CustomerAlreadyExistsException extends Error {
  constructor(message) {
    super(message);
    this.name = "CustomerAlreadyExistsException";
    this.httpStatusCode = 409;
  }
}

module.exports = { CustomerAlreadyExistsException };
