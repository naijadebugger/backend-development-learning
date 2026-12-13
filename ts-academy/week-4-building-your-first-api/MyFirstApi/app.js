const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

app.listen(PORT);

// in-memory storage
const products = [
  { id: "101", name: "Samsung", price: 250000, color: "Black" },
  { id: "102", name: "iPhone", price: 500000, color: "White" },
];

let nextId = 103

app.get('/welcome', (req, res) => {
  res.send("Welcome");  
})

app.get('/api/status/', (req, res) => {
  res.json({
    status: "Success",
    message: "Server is running"
  })
})

// create new product
app.post('/api/products/', (req, res) => {
   const newProduct = {
    id: String(nextId++),
    ...req.body
  };

  products.push(newProduct)
  
  res.json(newProduct);
})

// get all products
app.get('/api/products/', (req, res) => {
  res.json(products)
});

// get product id
app.get('/api/products/:id', (req, res) => {
  const productID = req.params.id;
  const productBody = req.body
  const product = products.find(product => product.id === productID);
  res.json({ productID });
  
  if(!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product)
})

// update product
app.patch('/api/products/:id', (req, res) => {
  const productId = req.params.id;
  const newData = req.body;

  const productIndex = products.findIndex(item => item.id === productId);
 

  if(productIndex === -1){
    return res.status(404).json({ message: "Product not found"});
  }

  products[productIndex] = {
    ...products[productIndex],
    ...newData
  };

  res.json(products[productIndex]);

});

// handle product delete
app.delete('/api/products/:id', (req, res) => {
  const id = req.params.id; 
  
  const productIndex = products.findIndex(item => item.id === id);

  if(productIndex === -1){
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  products.splice(productIndex, 1); // removes one product

  res.json({
    message: 'Product deleted successfully'
  });
});

// start-server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})





