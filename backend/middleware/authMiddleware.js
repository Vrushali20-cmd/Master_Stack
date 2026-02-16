const jwt = require('jsonwebtoken');
const User = require('../models/User');

// --- PROTECT ROUTE (Verification Gate) ---
exports.protect = async (req, res, next) => {
    let token;

    // 1. Check for token in Authorization Header (Standard Practice)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    } 
    // 2. Fallback: Check for token in Cookies (If using Cookie-only auth)
    else if (req.cookies && req.cookies.accessToken) {
        token = req.cookies.accessToken;
    }

    // If no token is found, stop the request immediately
    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: "Access Denied. No token provided in headers." 
        });
    }

    try {
        // Verify the token using your Access Secret
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        // Find the user and attach to request object
        // .select('-password') is crucial for security!
        req.user = await User.findById(decoded.id).select('-password');

        if (!req.user) {
            return res.status(404).json({ success: false, message: "User identity not found" });
        }

        next(); // Move to the actual Controller
    } catch (err) {
        // If the token is expired, Postman will show this specific error
        return res.status(401).json({ 
            success: false, 
            message: "Token expired or corrupted. Request a new one via /refresh." 
        });
    }
};

// --- AUTHORIZE ROLES (Tier Gate) ---
// Use this to lock "Architect" modules
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.tier)) {
            return res.status(403).json({ 
                success: false, 
                message: `The ${req.user.tier} tier does not have permission to view this Masterclass.` 
            });
        }
        next();
    };
};