require('dotenv').config();
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!mongoose.isValidObjectId(decoded.id)) {
            return res.status(400).json({ message: "Invalid user" });
        }

        req.user = { id: decoded.id };
        next();

    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
};

module.exports = authMiddleware;
