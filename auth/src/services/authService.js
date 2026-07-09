const { getSaltHashPassword, verifyPassword, getJWTToken } = require("../utils");
const {
  CustomerAlreadyExistsException,
  WrongLoginInfoException,
  PasswordNotFoundException,
} = require("../exceptions");
const { Customer } = require("../db/models");

async function registerUser(name, email, password) {
  if (!password) {
    throw new PasswordNotFoundException("Password is required");
  }

  const existing = await Customer.findOne({ where: { email } });
  if (existing) {
    throw new CustomerAlreadyExistsException("Customer already exists");
  }

  const { passwordHash } = getSaltHashPassword(password);
  await Customer.create({ name, email, password: passwordHash });
}

async function getTokenFromEmailAndPassword(email, password) {
  if (!password) {
    throw new PasswordNotFoundException("Password is required");
  }

  const customer = await Customer.findOne({ where: { email } });
  if (!customer || !verifyPassword(password, customer.password)) {
    throw new WrongLoginInfoException("Invalid email or password");
  }

  const token = getJWTToken({ id: customer.id, email: customer.email });
  return {
    token,
    customer: {
      id: customer.id,
      name: customer.name,
      email: customer.email,
    },
  };
}

module.exports = { registerUser, getTokenFromEmailAndPassword };
