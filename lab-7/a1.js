const http = require('http');

const server = http.createServer((req,res) => {

    if(req.url === "/favicon.ico"){
        res.end();
        return;
    }

    console.log("Request URL:", req.url);
    res.end("Hello world in HTTP server");
})

server.listen(3000, () => {
    console.log("Server is running on port 3000");
})


//if you want to create a server using https

// const https = require("https");
// const fs = require("fs");

// key.pem : Contains the private key.
// cert.pem :Contains the SSL/TLS certificate.

// const options = {
//     key : fs.readFileSync("key.pem");
//     cert: fs.readFileSync("cert.pem");
// };

// const server = https.createServer(options, (req,res) => {
//     res.end("Hello secure world");
// });

// server.listen(3000, () => {
//     console.log("HTTPS server is running on port 3000");
// });