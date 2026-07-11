const express = require("express");
const { registerLoan, getLoan } = require("./services");
const { statusCodes } = require("./enums");
const { authHandler } = require("./middlewares");

const loansRoute = express.Router();

loansRoute.use(authHandler);

loansRoute.post("/register", function (req, res, next) {
  const { loanTypeId, amount } = req.body;

  registerLoan(req.user.id, loanTypeId, amount)
    .then((loan) =>
      res.status(201).json({ result: statusCodes.SUCCESS, loan })
    )
    .catch(next);
});

loansRoute.get("/:id", function (req, res, next) {
  getLoan(req.user.id, req.params.id)
    .then((loan) => res.json({ result: statusCodes.SUCCESS, loan }))
    .catch(next);
});

module.exports = { loansRoute };
