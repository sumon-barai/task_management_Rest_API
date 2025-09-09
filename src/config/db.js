const mongoose = require("mongoose");

function connectDB() {
  return mongoose.connect(process.env.MONGODB_URI, {
    autoIndex: true,
  });
}

module.exports = connectDB;
