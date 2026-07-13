const { Loan } = require("./loan");
const { LoanType } = require("./loanType");
const { CustomerLoan } = require("./customerLoan");

Loan.belongsTo(LoanType, { foreignKey: "loan_type_id" });
LoanType.hasMany(Loan, { foreignKey: "loan_type_id" });

module.exports = {
  Loan,
  LoanType,
  CustomerLoan,
};
