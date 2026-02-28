const { mongoose } = require("mongoose");

const connectDB = (uri) => {
  console.log("connect DB successfully");
  return mongoose.connect(uri);
};

module.exports = connectDB;
