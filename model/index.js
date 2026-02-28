const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name must be provided"] },
  price: { type: Number, required: [true, "Price must be provided"] },
  feature: { type: Boolean, default: false },
  rating: { type: Number, default: false },
  createdAt: { type: Date, default: Date.now() },
  company: {
    type: String,
    enum: {
      values: ["apple", "samsung", "mi", "dell"],
      message: `{Value} is not supported`,
    },
  },
});

module.exports = mongoose.model("Product", ProductSchema);
