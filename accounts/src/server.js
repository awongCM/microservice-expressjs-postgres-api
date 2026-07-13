const express = require("express");
const bodyParser = require("body-parser");
const { accountsRoute } = require("./routes");
const { errorHandler } = require("./middlewares");
const { healthHandler } = require("./utils/health");

const app = express();

app.get("/health", healthHandler);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(accountsRoute);
app.use(errorHandler);

module.exports = app;
