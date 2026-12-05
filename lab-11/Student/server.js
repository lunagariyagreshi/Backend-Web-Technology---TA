const express = require("express");
const mongoose = require("mongoose");

const studentRoutes = require("./studentroutes");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/Backend-TA")
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.log(err));

// Routes
app.use("/api/student", studentRoutes);

// Server
app.listen(3002, () => {
    console.log("Server is running on port 3000");
});