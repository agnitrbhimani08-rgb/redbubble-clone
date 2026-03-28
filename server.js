const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/redbubble")
.then(() => console.log("MongoDB Connected"));

const Product = mongoose.model("Product", {
  name: String,
  price: Number,
  image: String
});

app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post("/api/products", async (req, res) => {
  const p = new Product(req.body);
  await p.save();
  res.json(p);
});

app.listen(5000, () => console.log("Server running on 5000"));
