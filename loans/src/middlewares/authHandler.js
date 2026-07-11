const jwt = require("jsonwebtoken");
const { UnauthorizedAccessException } = require("../exceptions");

function authHandler(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthorizedAccessException("Missing or invalid token"));
  }

  const token = authHeader.slice(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: payload.id,
      email: payload.email,
    };
    next();
  } catch (error) {
    next(new UnauthorizedAccessException("Invalid or expired token"));
  }
}

module.exports = { authHandler };
