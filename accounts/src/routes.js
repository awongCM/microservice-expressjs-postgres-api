const express = require("express");
const { registerAccount, getAccount } = require("./services");
const { statusCodes } = require("./enums");

const accountsRoute = express.Router();

accountsRoute.post("/register", function (req, res, next) {
  const customerId = req.headers["user-id"];
  const { accountTypeId, initialBalance } = req.body;

  registerAccount(customerId, accountTypeId, initialBalance)
    .then((account) =>
      res.status(201).json({ result: statusCodes.SUCCESS, account })
    )
    .catch(next);
});

accountsRoute.get("/:id", function (req, res, next) {
  const customerId = req.headers["user-id"];

  getAccount(customerId, req.params.id)
    .then((account) => res.json({ result: statusCodes.SUCCESS, account }))
    .catch(next);
});

module.exports = { accountsRoute };
