const checkAdmin = (req,res,next) => {

    if(req.user.role !== "Admin"){

        return res.status(403).json({
            message:"Access denied. Admin only allows"
        });
    }

    next();
};

module.exports = checkAdmin;
