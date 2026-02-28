require("dotenv").config();
const Product = require("./model/index");

const connectDB = require("./db/db");
const productJson = require("./product.json");

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Product.create(productJson);
  } catch (error) {
    console.log(error);
  }
};
start();
