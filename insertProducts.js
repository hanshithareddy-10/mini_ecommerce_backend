// insertProducts.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./src/models/Product");

dotenv.config();

const products = [
  {
    name: "Wireless Bluetooth Earbuds",
    description: "Noise-cancelling, long battery life earbuds.",
    price: 2499,
    image_url: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80",
    category: "Electronics",
  },
  {
    name: "Smart Watch Series 5",
    description: "Fitness tracking, notifications, and heart rate monitor.",
    price: 4999,
    image_url: "https://images.unsplash.com/photo-1523473827532-9b9d26e7ed58?auto=format&fit=crop&w=600&q=80",
    category: "Electronics",
  },
  {
    name: "Matte Lipstick Set",
    description: "Long-lasting waterproof matte lipsticks.",
    price: 899,
    image_url: "https://images.unsplash.com/photo-1617043869990-9aa6f5c43f3c?auto=format&fit=crop&w=600&q=80",
    category: "Cosmetics",
  },
  {
    name: "Facial Cleanser",
    description: "Gentle cleanser for daily skincare routine.",
    price: 499,
    image_url: "https://images.unsplash.com/photo-1615191510134-7f16ce738d99?auto=format&fit=crop&w=600&q=80",
    category: "Cosmetics",
  },
  {
    name: "Casual Cotton T-Shirt",
    description: "Soft, breathable t-shirt with modern fit.",
    price: 699,
    image_url: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80",
    category: "Fashion",
  },
  {
    name: "Stylish Denim Jacket",
    description: "Classic fit denim jacket with button closure.",
    price: 1799,
    image_url: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
    category: "Fashion",
  },
  {
    name: "LED Table Lamp",
    description: "Modern lamp with brightness adjustment.",
    price: 1299,
    image_url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80",
    category: "Home Appliances",
  },
  {
    name: "Electric Kettle",
    description: "Quick boiling stainless steel electric kettle.",
    price: 1599,
    image_url: "https://unsplash.com/photos/gold-beats-wireless-headphones-bWZAPKm0zZE",
    category: "Home Appliances",
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB");
    await Product.insertMany(products);
    console.log("🎉 All products inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("❌ Error inserting products:", err);
  });
  