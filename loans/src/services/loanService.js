const { Loan, LoanType, CustomerLoan } = require("../db/models");
const {
  LoansNotFoundException,
  UnauthorizedAccessException,
} = require("../exceptions");

async function seedLoanTypes() {
  const count = await LoanType.count();
  if (count === 0) {
    await LoanType.bulkCreate([
      { type: "personal" },
      { type: "mortgage" },
    ]);
  }
}

async function registerLoan(customerId, loanTypeId, amount) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const loanType = await LoanType.findByPk(loanTypeId);
  if (!loanType) {
    throw new LoansNotFoundException("Loan type not found");
  }

  const interestRate = loanType.type === "mortgage" ? 0.035 : 0.05;

  const loan = await Loan.create({
    amount,
    balance: amount,
    interestRate,
    lastAccessTimeStamp: new Date(),
    loan_type_id: loanTypeId,
  });

  await CustomerLoan.create({
    customer_id: customerId,
    loan_id: loan.id,
  });

  return loan;
}

async function getLoan(customerId, loanId) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const ownership = await CustomerLoan.findOne({
    where: { customer_id: customerId, loan_id: loanId },
  });

  if (!ownership) {
    throw new UnauthorizedAccessException(
      "Not authorized to access this loan"
    );
  }

  const loan = await Loan.findByPk(loanId, {
    include: [{ model: LoanType }],
  });

  if (!loan) {
    throw new LoansNotFoundException("Loan not found");
  }

  loan.lastAccessTimeStamp = new Date();
  await loan.save();

  return loan;
}

module.exports = { seedLoanTypes, registerLoan, getLoan };
