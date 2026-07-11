const {
  Account,
  AccountType,
  CustomerAccount,
} = require("../db/models");
const { connection } = require("../db/config");
const {
  AccountNotFoundException,
  UnauthorizedAccessException,
  ValidationException,
} = require("../exceptions");

async function seedAccountTypes() {
  const count = await AccountType.count();
  if (count === 0) {
    await AccountType.bulkCreate([
      { type: "checking" },
      { type: "savings" },
    ]);
  }
}

function validateRegisterInput(accountTypeId, initialBalance) {
  const typeId = Number(accountTypeId);
  if (!Number.isInteger(typeId) || typeId <= 0) {
    throw new ValidationException("accountTypeId must be a positive integer");
  }

  const balance = initialBalance === undefined ? 0 : Number(initialBalance);
  if (!Number.isFinite(balance) || balance < 0) {
    throw new ValidationException("initialBalance must be zero or greater");
  }

  return { typeId, balance };
}

async function registerAccount(customerId, accountTypeId, initialBalance = 0) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const { typeId, balance } = validateRegisterInput(accountTypeId, initialBalance);

  const accountType = await AccountType.findByPk(typeId);
  if (!accountType) {
    throw new AccountNotFoundException("Account type not found");
  }

  const interestRate = accountType.type === "savings" ? 0.02 : 0;

  return connection.transaction(async (transaction) => {
    const account = await Account.create(
      {
        balance,
        interestRate,
        overDraft: 0,
        lastAccessTimeStamp: new Date(),
        account_type_id: typeId,
      },
      { transaction }
    );

    await CustomerAccount.create(
      {
        customer_id: customerId,
        account_id: account.id,
      },
      { transaction }
    );

    return account;
  });
}

async function getAccount(customerId, accountId) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const parsedAccountId = Number(accountId);
  if (!Number.isInteger(parsedAccountId) || parsedAccountId <= 0) {
    throw new ValidationException("Account id must be a positive integer");
  }

  const ownership = await CustomerAccount.findOne({
    where: { customer_id: customerId, account_id: parsedAccountId },
  });

  if (!ownership) {
    throw new UnauthorizedAccessException(
      "Not authorized to access this account"
    );
  }

  const account = await Account.findByPk(parsedAccountId, {
    include: [{ model: AccountType }],
  });

  if (!account) {
    throw new AccountNotFoundException("Account not found");
  }

  account.lastAccessTimeStamp = new Date();
  await account.save();

  return account;
}

module.exports = { seedAccountTypes, registerAccount, getAccount };
