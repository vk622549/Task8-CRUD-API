const express = require("express");
const app = express();

app.use(express.json());

const products = [];

// CREATE PRODUCT
app.post("/products", (req, res) => {

    const product = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };

    products.push(product);

    res.status(201).json(product);
});
app.get("/test", (req, res) => {
    res.send("TEST OK");
});

// GET ALL PRODUCTS
app.get("/products", (req, res) => {
    res.json(products);
});


    const product = products.find(
        p => p.id == req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});
app.get("/products/:id", (req, res) => {

    const product = products.find(
        p => p.id == req.params.id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});
// HOME PAGE
app.get("/", (req, res) => {
    res.send("CRUD API Running");
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on port 3000");
});