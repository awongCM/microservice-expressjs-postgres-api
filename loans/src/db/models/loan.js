const { connection } = require("../config");

const { DataTypes } = require("sequelize");

const Loan = connection.define(
  "Loan",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    balance: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    interestRate: {
      type: DataTypes.FLOAT,
      allowNull: true,
      defaultValue: 0,
    },
    lastAccessTimeStamp: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    loan_type_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "loans",
  }
);

module.exports = { Loan };
