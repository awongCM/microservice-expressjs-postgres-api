const { Loan, LoanType, CustomerLoan } = require("../db/models");
const { connection } = require("../db/config");
const {
  LoansNotFoundException,
  UnauthorizedAccessException,
  ValidationException,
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

function validateRegisterInput(loanTypeId, amount) {
  const typeId = Number(loanTypeId);
  if (!Number.isInteger(typeId) || typeId <= 0) {
    throw new ValidationException("loanTypeId must be a positive integer");
  }

  const parsedAmount = Number(amount);
  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    throw new ValidationException("amount must be greater than zero");
  }

  return { typeId, parsedAmount };
}

async function registerLoan(customerId, loanTypeId, amount) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const { typeId, parsedAmount } = validateRegisterInput(loanTypeId, amount);

  const loanType = await LoanType.findByPk(typeId);
  if (!loanType) {
    throw new LoansNotFoundException("Loan type not found");
  }

  const interestRate = loanType.type === "mortgage" ? 0.035 : 0.05;

  return connection.transaction(async (transaction) => {
    const loan = await Loan.create(
      {
        amount: parsedAmount,
        balance: parsedAmount,
        interestRate,
        lastAccessTimeStamp: new Date(),
        loan_type_id: typeId,
      },
      { transaction }
    );

    await CustomerLoan.create(
      {
        customer_id: customerId,
        loan_id: loan.id,
      },
      { transaction }
    );

    return loan;
  });
}

async function getLoan(customerId, loanId) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const parsedLoanId = Number(loanId);
  if (!Number.isInteger(parsedLoanId) || parsedLoanId <= 0) {
    throw new ValidationException("Loan id must be a positive integer");
  }

  const ownership = await CustomerLoan.findOne({
    where: { customer_id: customerId, loan_id: parsedLoanId },
  });

  if (!ownership) {
    throw new UnauthorizedAccessException(
      "Not authorized to access this loan"
    );
  }

  const loan = await Loan.findByPk(parsedLoanId, {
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
