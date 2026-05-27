import jwt from 'jsonwebtoken';

const userAuth = (req, res, next) => {
    try {
        console.log("All Headers:", req.headers);
        console.log("Authorization Header:", req.headers.authorization);

        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.json({
                success: false,
                message: "No token provided"
            });
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            return res.json({
                success: false,
                message: "Invalid token format"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = decoded.id;

        next();
    } catch (error) {
        console.log("JWT Error:", error.message);

        return res.json({
            success: false,
            message: error.message
        });
    }
};

export default userAuth;