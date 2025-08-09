const jwt = require('jsonwebtoken');

const checkToken = async (req , res, next) =>{
    try {
    const authHeader = req.headers?.authorization;

    if (!authHeader) {
        return res.status(403).json({message: "No Token provided."});
    }

    // Extract token from "Bearer <token>"
    const token = authHeader.startsWith('Bearer ') 
        ? authHeader.substring(7) 
        : authHeader;

    if (!token) {
        return res.status(403).json({message: "No Token provided."});
    }

    await jwt.verify(token, "estore-secret-key");
    next();
    }catch  (error){
        console.log("jwt Token verification failed:",error.message);
        res.status(401).json({message:"Authorization failed!"});
    }
};

module.exports = checkToken;