const express = require("express");
const { registerLoan, getLoan } = require("./services");
const { statusCodes } = require("./enums");

const loansRoute = express.Router();

loansRoute.post("/register", function (req, res, next) {
  const customerId = req.headers["user-id"];
  const { loanTypeId, amount } = req.body;

  registerLoan(customerId, loanTypeId, amount)
    .then((loan) =>
      res.status(201).json({ result: statusCodes.SUCCESS, loan })
    )
    .catch(next);
});

loansRoute.get("/:id", function (req, res, next) {
  const customerId = req.headers["user-id"];

  getLoan(customerId, req.params.id)
    .then((loan) => res.json({ result: statusCodes.SUCCESS, loan }))
    .catch(next);
});

module.exports = { loansRoute };
