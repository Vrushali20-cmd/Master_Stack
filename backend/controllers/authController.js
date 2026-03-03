const User = require('../models/User');
const jwt = require('jsonwebtoken');

// --- HELPER: SEND RESPONSE ---
const sendTokenResponse = async (user, statusCode, res) => {
    const accessToken = user.getSignedJwtToken();
    const refreshToken = user.getSignedRefreshToken();

    // Update refresh token in DB using findByIdAndUpdate to bypass the pre-save hook
    await User.findByIdAndUpdate(user._id, { refreshToken: refreshToken });

    const cookieOptions = {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    };

    res.status(statusCode)
        .cookie('refreshToken', refreshToken, cookieOptions)
        .json({
            success: true,
            accessToken,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                tier: user.tier,
                progress: user.learningProgress
            }
        });
};

// @desc    Register user
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const user = await User.create({ name, email, password });
        await sendTokenResponse(user, 201, res);

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Login user
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Provide email & password" });
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user) return res.status(404).json({ message: "User not found" });

        const isMatch = await user.matchPassword(password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        await sendTokenResponse(user, 200, res);

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get current logged in user
exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Refresh access token

exports.refreshAccessToken = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        if (!token) return res.status(401).json({ message: "Session expired" });

        // FIXED: Using JWT_REFRESH_SECRET here
        const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
        const user = await User.findOne({ _id: decoded.id, refreshToken: token });
        
        if (!user) return res.status(403).json({ message: "Invalid session" });

        const newAccessToken = user.getSignedJwtToken();
        res.json({ success: true, accessToken: newAccessToken });
    } catch (error) {
        res.status(403).json({ message: "Token verification failed" });
    }
};

// @desc    Logout user
exports.logoutUser = async (req, res) => {
    try {
        const token = req.cookies.refreshToken;
        await User.findOneAndUpdate({ refreshToken: token }, { $set: { refreshToken: null } });
        res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'strict' });
        res.json({ success: true, message: "Logged out successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};