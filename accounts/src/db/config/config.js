const configs = {
  development: {
    uri:
      process.env.DEV_DB_URI ??
      "postgres://bankadmin:bankpassword@localhost:5432/shared_db_service",
    logging: console.log,
  },
  test: {
    uri: process.env.TEST_DB_URI ?? "sqlite://:memory:",
    logging: false,
  },
  production: {
    uri:
      process.env.PROD_DB_URI ??
      "postgres://bankadmin:bankpassword@localhost:5432/shared_db_service",
    logging: false,
  },
};

module.exports = configs;
