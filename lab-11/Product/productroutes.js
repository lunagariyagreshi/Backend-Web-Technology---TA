const express = require("express");

const Product = require("./product");

const app = express();

// Create Product
app.post("/", async (req, res) => {
    try {
        const product = new Product(req.body);

        const savedProduct = await product.save();

        res.status(201).json(savedProduct);
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});


// Read All Products (Search + Pagination)
app.get("/", async (req, res) => {
    try {
        const { n, page = 1, limit = 5 } = req.query;

        let filter = {};

        if(n) {
            filter.name = { $regex: n, $options: "i" };
        }

        const skip = (page - 1) * limit;

        const data = await Product.find(filter)
            .skip(skip)
            .limit(parseInt(limit));

        const total = await Product.countDocuments(filter);

        res.json({
            totalRecords: total,
            page: Number(page),
            limit: Number(limit),
            data
        });
    }
    catch(err) {
        res.status(500).json({ error: err.message });
    }
});


// Read Product By ID
app.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if(!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(product);
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});


// Update Product
app.put("/:id", async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if(!updatedProduct) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(updatedProduct);
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});


// Delete Product
app.delete("/:id", async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if(!deletedProduct) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    }
    catch(err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = app;