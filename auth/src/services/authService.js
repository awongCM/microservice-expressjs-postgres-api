const { hashPassword, verifyPassword, getJWTToken } = require("../utils");
const {
  CustomerAlreadyExistsException,
  WrongLoginInfoException,
  ValidationException,
} = require("../exceptions");
const { Customer } = require("../db/models");
const { UniqueConstraintError } = require("sequelize");

function validateRegistrationInput(name, email, password) {
  if (!name || typeof name !== "string" || !name.trim()) {
    throw new ValidationException("Name is required");
  }
  if (!email || typeof email !== "string" || !email.includes("@")) {
    throw new ValidationException("A valid email is required");
  }
  if (!password || typeof password !== "string" || password.length < 8) {
    throw new ValidationException("Password must be at least 8 characters");
  }
}

async function registerUser(name, email, password) {
  validateRegistrationInput(name, email, password);

  const existing = await Customer.findOne({ where: { email } });
  if (existing) {
    throw new CustomerAlreadyExistsException("Customer already exists");
  }

  const passwordHash = await hashPassword(password);

  try {
    await Customer.create({ name: name.trim(), email: email.trim(), password: passwordHash });
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      throw new CustomerAlreadyExistsException("Customer already exists");
    }
    throw error;
  }
}

async function getTokenFromEmailAndPassword(email, password) {
  if (!email || !password) {
    throw new ValidationException("Email and password are required");
  }

  const customer = await Customer.findOne({ where: { email } });
  if (!customer || !(await verifyPassword(password, customer.password))) {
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
