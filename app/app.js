const express = require("express");

const router = require("../src/routes");
const middleware = require("./middleware");
const notFoundHandler = require("./notFoundHandler");
const errorHandler = require("./errorHandler");

const app = express();

// necessary middleware
app.use(middleware);

// router setup
app.use("/api/v1", router);

// 404 route middleware
app.use(notFoundHandler);

// error handler middleware
app.use(errorHandler);

module.exports = app;
