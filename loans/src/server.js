const express = require("express");
const bodyParser = require("body-parser");
const { loansRoute } = require("./routes");
const { errorHandler } = require("./middlewares");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(loansRoute);
app.use(errorHandler);

module.exports = app;
