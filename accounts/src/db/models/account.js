const { connection } = require("../config");

const { DataTypes } = require("sequelize");

const Account = connection.define(
  "Account",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    balance: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    interestRate: {
      type: DataTypes.FLOAT,
      allowNull: true,
      defaultValue: 0,
    },
    overDraft: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      defaultValue: 0,
    },
    lastAccessTimeStamp: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    account_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "accounts",
  }
);

module.exports = { Account };
