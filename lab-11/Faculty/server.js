const express = require("express");
const mongoose = require("mongoose");

const facultyRoutes = require("./facultyroutes");

const app = express();

//middleware
app.use(express.json());

//mongodb connection
mongoose.connect("mongodb://127.0.0.1:27017/Backend-TA")
.then(()=> console.log("Connected to MongoDB"))
.catch((err)=> console.log(err));

//routes
app.use("/api/faculty", facultyRoutes);

//server
app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
});