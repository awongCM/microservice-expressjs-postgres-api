const { connection } = require("../config");

const { DataTypes } = require("sequelize");

const CustomerLoan = connection.define(
  "CustomerLoan",
  {
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
    loan_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    tableName: "customer_loans",
    timestamps: false,
  }
);

module.exports = { CustomerLoan };
