const jwt = require("jsonwebtoken");

const verifytoken = (req,res,next) => {

    // get Authorization header
    const authHeader = req.headers.authorization;

    //check token availability
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            message:"Access denied. Token required"
        });
    }

    //extract token
    const token = authHeader.split(" ")[1];

    try{

        //verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        //store decoded user information
        req.user = decoded;

        // move to next middleware
        next();
    }
    catch(error){
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = verifytoken;