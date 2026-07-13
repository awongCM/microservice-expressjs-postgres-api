const jwt = require("jsonwebtoken");
const { UnauthorizedCustomerException } = require("../exceptions");
const { Customer } = require("../db/models");

async function authHandler(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthorizedCustomerException("Missing or invalid token"));
  }

  const token = authHeader.slice(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const customer = await Customer.findByPk(payload.id);
    if (!customer) {
      return next(new UnauthorizedCustomerException("Customer no longer exists"));
    }

    req.user = {
      id: customer.id,
      email: customer.email,
    };
    next();
  } catch (error) {
    next(new UnauthorizedCustomerException("Invalid or expired token"));
  }
}

module.exports = { authHandler };
