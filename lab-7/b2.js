const http = require('http');

const server = http.createServer((req,res) => {

    if(req.url === '/'){
        res.end("welcome to the home page");
    }
    else if(req.url === '/about'){
        res.end("This is the about page");
    }
    else if(req.url === '/contact'){
        res.end("This is the contact page");
    }
    else if(req.url === '/cart'){
        res.end("This is the cart page");
    }
    else if(req.url === '/payment'){
        res.end("This is the payment page");
    }
    else {
        res.end('Sorry, that page does not exist.');
    }
})

server.listen(3000, () => {
    console.log("Server started on port 3000");
})