const jwt = require('jsonwebtoken');
const doctorModel = require('../models/doctorModel');

const authAdmin = async(req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.status(403).json({
                message: "token not valid"
            })
        };

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        if(decode.role !== "admin"){
            return res.status(403).json({
                message: "admin only , access denied"
            })
        }

        req.userId = decode.email
        next();
    } catch (error) {
        console.log("authAdmin error:", error);
        res.status(500).json({
            message: "admin error"
        })
    }
};

module.exports = {authAdmin};