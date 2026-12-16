const express = require("express");
const app = express();

const PORT = 3000;

app.use(express.json());

// in-memory storage
const products = [
  { id: "101", name: "Samsung", price: 250000, color: "Black" },
  { id: "102", name: "iPhone", price: 500000, color: "White" },
];

let nextId = 103;

// welcome route
app.get("/welcome", (req, res) => {
  res.send("Welcome");
});

// server status
app.get("/api/status", (req, res) => {
  res.json({
    status: "Success",
    message: "Server is running",
  });
});

// create new product
app.post("/api/products", (req, res) => {
  const newProduct = {
    ...req.body,
    id: String(nextId++),
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

// get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// get product by ID
app.get("/api/products/:id", (req, res) => {
  const productID = req.params.id;

  const product = products.find((item) => item.id === productID);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.json(product);
});

// update product
app.patch("/api/products/:id", (req, res) => {
  const productId = req.params.id;
  const updatedData = { ...req.body };

  delete updatedData.id;

  const productIndex = products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  products[productIndex] = {
    ...products[productIndex],
    ...updatedData,
  };

  res.json(products[productIndex]);
});

// delete product
app.delete("/api/products/:id", (req, res) => {
  const id = req.params.id;

  const productIndex = products.findIndex((item) => item.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  products.splice(productIndex, 1);

  res.json({
    message: "Product deleted successfully",
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
