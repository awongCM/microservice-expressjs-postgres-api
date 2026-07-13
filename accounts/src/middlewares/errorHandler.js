const { statusCodes } = require("../enums");

function errorHandler(err, req, res, next) {
  const status = err.httpStatusCode || 500;
  const response = {
    result: statusCodes.ERROR,
    name: err.name,
  };

  if (status >= 500) {
    console.error(err);
    response.message = "Internal server error";
  } else {
    response.message = err.message;
  }

  res.status(status).json(response);
}

module.exports = { errorHandler };
