const express = require('express');

//loads variables from .env into process.env
require("dotenv").config();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware to read json data
app.use(express.json());

//Authantication routes
app.use("/api/auth", authRoutes);

//User and protected routes
app.use("/api", userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
})