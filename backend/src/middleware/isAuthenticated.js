
const jwt = require('jsonwebtoken');

const isAuthenticted = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Token not found",
                success: false
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = decode.userId;


        next();

    } catch (error) {
        console.error(error);

        return res.status(401).json({
            message: "Invalid or expired token",
            success: false
        });
    }
};

module.exports = { isAuthenticted };
