const express = require("express");
const app = express();
const port = 3000;

// const simpleMiddleware = (req, res, next) => {
//     console.log("Middleware executed");
//     console.log(req.url);
//     next(); // pass control to the next middleware or route handler
// };

// if you want to apply middleware to all eroutes then use app.use

//app.use(simplemMiddleware);

// or

// app.use((req,res,next) => {
//     console.log("Middleware executed");
//     console.log("Request url : ",req.url);
//     next();
// });



// basic route

// app.get('/', simpleMiddleware, (req,res) => {
//     res.send("Hello, Middleware!");
// });

// app.get('/about', (req,res) => {
//     res.send("About page");
// });


function authMiddleware(req,res,next){
    if(req.query.admin === "true"){
        next();
    }
    else{
        res.send("Access Denied");
    }
}


// http://localhost:3000/admin?admin=false or true or none
app.get("/admin", authMiddleware, (req,res) => {
    res.send("Welcome admin");
});

app.listen(port, () => {
    console.log(`server running at http://localhost:${port}`);
});