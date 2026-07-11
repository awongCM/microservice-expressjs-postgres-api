const { connection } = require("../config");

const { DataTypes } = require("sequelize");

const CustomerLoan = connection.define(
  "CustomerLoan",
  {
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: "customers",
        key: "id",
      },
    },
    loan_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: "loans",
        key: "id",
      },
    },
  },
  {
    tableName: "customer_loans",
    timestamps: false,
  }
);

module.exports = { CustomerLoan };
