function customError(status = 500, message = "something went wrong") {
  const error = new Error(message);
  error.status = status;
  return error;
}

module.exports = customError;
