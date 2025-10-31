const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const multer = require("multer");
const path = require("path");

// 🧠 Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // Folder to save images
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)), // Unique name
});

const upload = multer({ storage });

// 🟢 GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🟢 POST new product (with image upload)
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const newProduct = new Product({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image_url: req.file ? `/uploads/${req.file.filename}` : "", // Save image path
    });

    await newProduct.save();
    res.status(201).json({
      message: "✅ Product added successfully!",
      product: newProduct,
    });
  } catch (err) {
    console.error("Error adding product:", err);
    res.status(400).json({ message: err.message });
  }
});

// 🟢 GET single product by ID
router.get("/:id", async (req, res) => {
  console.log("🧠 Product ID received:", req.params.id);
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
