const jwt = require("jsonwebtoken");
const { UnauthorizedCustomerException } = require("../exceptions");

function authHandler(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthorizedCustomerException("Missing or invalid token"));
  }

  const token = authHeader.slice(7);
  try {
    const payload = jwt.verify(token, process.env.JWT_SALT);
    req.user = payload;
    next();
  } catch (error) {
    next(new UnauthorizedCustomerException("Invalid or expired token"));
  }
}

module.exports = { authHandler };
