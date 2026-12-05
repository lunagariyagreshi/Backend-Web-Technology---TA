const express = require('express');

const fs = require('fs');
const app = express();
const PORT = 3030;

app.get('/', (req,res) => {
    fs.readFile('home.html', (err,data)=>{
        if(err){
            res.status(500).send(err);
        }
        else{
            res.status(200).type('text/html').send(data);
        }
    });
});

app.get('/about', (req,res) => {

    // fs.readFile('about.html', (err, data) => {
    //     if(err){
    //         res.status(500).send(err);
    //     }
    //     else{
    //         res.status(200).type('text/html'.send(data));
    //     }
    // })

    res.send('<h1>This is the about page</h1>');
});

app.get('/contact', (req, res) => {
    fs.readFile('contact.html', (err, data) => {
        if(err){
            res.status(500).send(err);
        }
        else{
            res.status(200).type('text/html').send(data);
        }
    });
});


app.get('/cart', (req,res) => {
    fs.readFile('cart.html', (err, data) => {
        if(err){
            res.status(500).send(err);
        }
        else{
            res.status(200).type('text/html').send(data);
        }
    });
});


app.get('/payment', (req,res) => {
    fs.readFile('payment.html', (err, data) => {
        if(err){
            res.status(500).send(err);      
        }
        else{
            res.status(200).type('text/html').send(data);
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})