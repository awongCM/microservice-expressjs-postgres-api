const {
  Account,
  AccountType,
  CustomerAccount,
} = require("../db/models");
const {
  AccountNotFoundException,
  UnauthorizedAccessException,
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

async function registerAccount(customerId, accountTypeId, initialBalance = 0) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const accountType = await AccountType.findByPk(accountTypeId);
  if (!accountType) {
    throw new AccountNotFoundException("Account type not found");
  }

  const interestRate = accountType.type === "savings" ? 0.02 : 0;

  const account = await Account.create({
    balance: initialBalance,
    interestRate,
    overDraft: 0,
    lastAccessTimeStamp: new Date(),
    account_type_id: accountTypeId,
  });

  await CustomerAccount.create({
    customer_id: customerId,
    account_id: account.id,
  });

  return account;
}

async function getAccount(customerId, accountId) {
  if (!customerId) {
    throw new UnauthorizedAccessException("Missing customer identity");
  }

  const ownership = await CustomerAccount.findOne({
    where: { customer_id: customerId, account_id: accountId },
  });

  if (!ownership) {
    throw new UnauthorizedAccessException(
      "Not authorized to access this account"
    );
  }

  const account = await Account.findByPk(accountId, {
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
