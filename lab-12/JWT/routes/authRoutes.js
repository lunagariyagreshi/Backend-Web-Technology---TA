const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

//Demo users
const users = [
    {
        id:1,
        username:"admin",
        password:"admin123",
        role:"Admin"
    },
    {
        id:2,
        username:"student",
        password:"student123",
        role:"Student"
    }
];

//login api

router.post("/login", (req,res) => {
    const {username, password} = req.body;

    //find user and check credentials
    const user = users.find(
        (u) => u.username === username && u.password === password
    );

    if(!user){
        return res.status(401).json({message:"Invalid username and password"});
    }

    // if user exist then create jwt token

    const token = jwt.sign(
        {
            id:user.id,
            username: user.username,
            role:user.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"1h"
        }
    );

    res.status(200).json({
        message:"Login successful",
        token:token
    });
});

module.exports = router;