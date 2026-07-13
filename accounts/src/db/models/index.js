const { Account } = require("./account");
const { AccountType } = require("./accountType");
const { Transaction } = require("./transaction");
const { CustomerAccount } = require("./customerAccount");

Account.belongsTo(AccountType, { foreignKey: "account_type_id" });
AccountType.hasMany(Account, { foreignKey: "account_type_id" });

Account.hasMany(Transaction, { foreignKey: "account_id" });
Transaction.belongsTo(Account, { foreignKey: "account_id" });

module.exports = {
  Account,
  AccountType,
  Transaction,
  CustomerAccount,
};
