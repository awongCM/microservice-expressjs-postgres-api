const { connection } = require("../config");

const { DataTypes } = require("sequelize");

const CustomerAccount = connection.define(
  "CustomerAccount",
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
    account_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: "accounts",
        key: "id",
      },
    },
  },
  {
    tableName: "customer_accounts",
    timestamps: false,
  }
);

module.exports = { CustomerAccount };
