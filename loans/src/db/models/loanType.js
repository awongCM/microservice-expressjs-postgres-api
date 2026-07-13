const { connection } = require("../config");

const { DataTypes } = require("sequelize");

const LoanType = connection.define(
  "LoanType",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "loan_types",
  }
);

module.exports = { LoanType };
