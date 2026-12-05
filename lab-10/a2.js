// Static middleware in Express is used to serve static files like HTML, CSS,JavaScript, and images directly to the client using express.static() without defining routes.

//The main advantage is that you don't need to create a separate route for every static file. Express serves them automatically.

const express = require('express');

const app = express();
const port = 3000;

//express.static() => It is built-in middleware provided by Express that allows the server to send static files directly to the browser.

// Serve static files from the current directory
app.use(express.static(__dirname));

// if you want to serve files from public folder
//app.use(express.static("public")); 

app.get('/', (req,res) => {
    res.send('static Middleware is working! Try accessing /hello.txt');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


//run this url to check the static files

// http://localhost:3000/
// http://localhost:3000/about.txt
// http://localhost:3000/hello.txt