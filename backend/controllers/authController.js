const User = require('../models/User');
const jwt = require('jsonwebtoken');

// --- HELPER: SET COOKIE AND SEND RESPONSE ---
const sendTokenResponse = async (user, statusCode, res) => {
    // Generate tokens from our User Model methods
    const accessToken = user.getSignedJwtToken();
    const refreshToken = user.getSignedRefreshToken();

    // Save refresh token in DB for validation logic
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    const cookieOptions = {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 Days
        httpOnly: true, // Master tip: Prevents XSS attacks
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    };

    res.status(statusCode)
        .cookie('refreshToken', refreshToken, cookieOptions) // Attaching the cookie
        .json({
            success: true,
            accessToken, // Access token for Axios Headers
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                tier: user.tier,
                progress: user.learningProgress
            }
        });
};

// 1. REGISTER
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ success: false, message: "User already exists" });

        // Note: Password hashing happens in UserSchema.pre('save') now!
        user = await User.create({ name, email, password });

        sendTokenResponse(user, 201, res);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. LOGIN
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: "Please provide credentials" });

        // .select('+password') because it's hidden by default in our model
        const user = await User.findOne({ email }).select('+password');
        if (!user) return res.status(404).json({ message: "Identity not found" });

        const isMatch = await user.matchPassword(password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        sendTokenResponse(user, 200, res);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. REFRESH TOKEN (Using Cookies)
exports.refreshAccessToken = async (req, res) => {
    // We check the cookie instead of the body for higher security
    const token = req.cookies.refreshToken;

    if (!token) return res.status(401).json({ message: "Session expired. Please re-login." });

    try {
        const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
        const user = await User.findOne({ _id: decoded.id, refreshToken: token });

        if (!user) return res.status(403).json({ message: "Invalid refresh session" });

        const newAccessToken = user.getSignedJwtToken();
        res.json({ success: true, accessToken: newAccessToken });
    } catch (err) {
        res.status(403).json({ message: "Token verification failed" });
    }
};

// 4. LOGOUT
exports.logoutUser = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;

        // Clear token from Database
        await User.findOneAndUpdate({ refreshToken: token }, { $set: { refreshToken: null } });

        // Clear the Cookie from Browser/Postman
        res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'strict' });
        
        res.json({ success: true, message: "Logged out. Session cleared." });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};