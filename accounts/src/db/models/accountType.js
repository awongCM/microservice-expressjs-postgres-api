const { connection } = require("../config");

const { DataTypes } = require("sequelize");

const AccountType = connection.define(
  "AccountType",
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
    tableName: "account_types",
  }
);

module.exports = { AccountType };
