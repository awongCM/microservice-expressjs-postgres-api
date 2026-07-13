const express = require("express");
const {
  getTokenFromEmailAndPassword,
  getCustomerById,
  registerUser,
} = require("./services");
const { statusCodes } = require("./enums");
const { authHandler } = require("./middlewares");

const authRoute = express.Router();

authRoute.get("/check-token", authHandler, function (req, res) {
  res.setHeader("User-Id", req.user.id);
  res.sendStatus(200);
});

authRoute.get("/me", authHandler, function (req, res, next) {
  getCustomerById(req.user.id)
    .then((user) => res.json({ result: statusCodes.SUCCESS, user }))
    .catch(next);
});

authRoute.post("/register", function (req, res, next) {
  const { name, email, password } = req.body;
  registerUser(name, email, password)
    .then(() => res.status(201).json({ result: statusCodes.SUCCESS }))
    .catch(next);
});

authRoute.post("/login", function (req, res, next) {
  const { email, password } = req.body;
  getTokenFromEmailAndPassword(email, password)
    .then((data) => res.json({ result: statusCodes.SUCCESS, data }))
    .catch(next);
});

module.exports = { authRoute };
