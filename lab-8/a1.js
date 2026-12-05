const express = require("express");

const app = express();

//app.use(express.json()); // middleware to parse JSON body into JavaScript object

app.get('/', (req,res) => {
    res.send("Hello world !! Welcome to the home page");
});



app.get("/user/:id", (req,res) => {
    console.log(req.params.id);
    res.send(`User ID is : ${req.params.id}`);
});


// app.post('/login', (req,res) => {

//     // res.send("Login successful");
//     // const user  = {name : 'admin', password:"admin123"};
//     // console.log("User:", user);
//     // res.json(user); 

//     //using req.body (need to install body-parser middleware)
//     const {name,email} = req.body;
//     console.log("Name:", name);
//     console.log("Email:", email);

//     res.json(`welcome ${name}, your email is ${email}`);
// });


 const port = 3030;
    app.listen(port, ()=>{
        console.log(`Server is running on port ${port}`);
    });