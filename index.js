require("dotenv").config()
const express = require("express");
const app = express();
const PORT = 5000;
const connectDB = require("./db/db")

const products_api = require("./routes/index")

app.get("/", (req, res) => {
  res.send("Hi i am live");
});


app.use("/api/products", products_api);


const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI)
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};

start()
