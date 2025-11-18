const mongoose = require("mongoose");

const connectDB = (url) => {
  return mongoose.connect(url, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10
  });
};

module.exports = connectDB;
