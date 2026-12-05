const express = require("express");
const mongoose = require("mongoose");

const productRoutes = require("./productroutes");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/Backend-TA")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log(err));

// Routes
app.use("/api/product", productRoutes);

// Server
app.listen(3001, () => {
    console.log("Server is running on port 3000");
});