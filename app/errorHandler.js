function errorHandler(error, req, res, next) {
  const status = error.status ? error.status : 500;
  const message = error.message ? error.message : "internal server error";

  res.status(status).json({
    message: message,
  });
}

module.exports = errorHandler;
