const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image_url: { type: String },
  category: { type: String, default: "Uncategorized" },
});

module.exports = mongoose.model("Product", productSchema);
