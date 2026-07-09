const { Sequelize } = require("sequelize");
const configs = require("./config");

const activeEnv =
  process.env.ACTIVE_ENV === "prod"
    ? "production"
    : process.env.ACTIVE_ENV || "development";

const enabledConfig = configs[activeEnv];

const connection = new Sequelize(enabledConfig.uri, {
  logging: enabledConfig.logging,
});

module.exports = { connection };
