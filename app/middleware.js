const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");

const middleware = [morgan("dev"), express.json(), helmet()];

module.exports = middleware;
