const { statusCodes } = require("../enums");

function errorHandler(err, req, res, next) {
  const status = err.httpStatusCode || 500;
  res.status(status).json({
    result: statusCodes.ERROR,
    message: err.message,
    name: err.name,
  });
}

module.exports = { errorHandler };
