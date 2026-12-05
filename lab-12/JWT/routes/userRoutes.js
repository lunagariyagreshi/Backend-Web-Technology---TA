const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const checkAdmin = require("../middleware/adminMiddleware");

//protected profile api
router.get("/profile", verifyToken, (req,res) => {

    res.status(200).json({
        message: "Welcome to your profile",
        user: req.user
    });

});


//admin only api
router.get("/admin", verifyToken, checkAdmin, (req,res) => {

     res.status(200).json({
        message: "Welcome Admin! You can access this page."
    });

});

module.exports = router;