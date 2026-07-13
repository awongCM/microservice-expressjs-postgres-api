const express = require("express");
const bodyParser = require("body-parser");
const { loansRoute } = require("./routes");
const { errorHandler } = require("./middlewares");
const { healthHandler } = require("./utils/health");

const app = express();

app.get("/health", healthHandler);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(loansRoute);
app.use(errorHandler);

module.exports = app;
