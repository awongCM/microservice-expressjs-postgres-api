const express = require("express");
const bodyParser = require("body-parser");
const { accountsRoute } = require("./routes");
const { errorHandler } = require("./middlewares");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(accountsRoute);
app.use(errorHandler);

module.exports = app;
