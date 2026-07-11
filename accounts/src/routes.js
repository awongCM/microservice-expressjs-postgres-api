const express = require("express");
const { registerAccount, getAccount } = require("./services");
const { statusCodes } = require("./enums");
const { authHandler } = require("./middlewares");

const accountsRoute = express.Router();

accountsRoute.use(authHandler);

accountsRoute.post("/register", function (req, res, next) {
  const { accountTypeId, initialBalance } = req.body;

  registerAccount(req.user.id, accountTypeId, initialBalance)
    .then((account) =>
      res.status(201).json({ result: statusCodes.SUCCESS, account })
    )
    .catch(next);
});

accountsRoute.get("/:id", function (req, res, next) {
  getAccount(req.user.id, req.params.id)
    .then((account) => res.json({ result: statusCodes.SUCCESS, account }))
    .catch(next);
});

module.exports = { accountsRoute };
