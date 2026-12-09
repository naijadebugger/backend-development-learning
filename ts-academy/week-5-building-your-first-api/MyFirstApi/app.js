const express = require('express');
const app = express();

const PORT = 3000;

app.listen(PORT);

app.use(express.json());


app.get('/welcome', (req, res) => {
  res.send("Welcome");  
})

app.get('/api/status/', (req, res) => {
  res.json({
    status: "Success",
    message: "Server is running"
  })
})

const products = [
  { id: "101", name: "Samsung", price: 250000, color: "Black" },
  { id : "102", name: "iPhone", price: 500000, color: "White" }
]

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

// update product data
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
  }

})

// return all products
app.get('/api/products/', (req, res) => {
  // res.json("return all products");
  res.json([
    { id: 1, name: "Laptop", price: 500000 },
    { id: 2, name: "Mouse", price: 15000 },
  ]);
});

// accept new product
app.post('/api/product/', (req, res) => {
  const newProduct = req.body;
  
  res.json(newProduct);
})


// get product id
app.get('/api/products/:id', (req, res) => {
  const productID = req.params.id;
  res.json({ productID });
  // console.log("get product id", req);
})





// Building My First API with Express.js




// const express =  require('express');
// const app = express();

// const PORT = 3000;

// app.get('/', (req, res) => {
//   res.send('API is running');
// });

// app.listen(3000);

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

// app.get('/products', (req,res) => {
//   res.json({ message: "All products" });
// });

// app.get('/api/status', (req, res) => {
//   res.json({
//     status: 'success',
//     message: "API is working"
//   });
// });















// // import express
// const express = require('express');
// const app = express();

// // define middleware
// app.use(express.json());

// // define data storage
// const products = [];


// // define unique id
// let productId = 1;

// app.post("/api/products", (req, res) => {
//   const { name, price, description, size, color, quantity } = req.body;

//   if (!name || !price) {
//     return res.status(400).json({ error: "Name and price are required" });
//   }

//   const newProduct = {
//     id: productId++,
//     name,
//     price,
//     description,
//     size,
//     color,
//     quantity,
//   };

//   products.push(newProduct);
//   res.status(201).json(newProduct);
// });

// app.get("/api/products/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const product = products.find((p) => p.id === id);
//   if (!product) {
//     return res.status(404).json({ error: "Product not found" });
//   }
//   res.json(product);
// });

// // get all products
// app.get('/api/products', (req, res) => {
//     res.json(products);

// })

// // define routes
// app.get('/', (req, res) => {
//     res.send('Hello, World');
// });

// app.get('/api/data', (req, res) => {
//     const data = {
//         message: 'This is some sample data from the API',
//         timestamp: new Date(),
//     };

//     res.json(data);
// })
 
// // define port 
// const PORT = 3000;

// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`)
// })