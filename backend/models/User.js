const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, "Please add a name"], 
        trim: true 
    },
    email: { 
        type: String, 
        required: [true, "Please add an email"], 
        unique: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please add a valid email"]
    },
    password: { 
        type: String, 
        required: [true, "Please add a password"], 
        minlength: 6, 
        select: false // Automatically hide password from API responses
    },
    
    // --- MASTERY TRACKING (For your Roadmap) ---
    tier: { 
        type: String, 
        enum: ['explorer', 'architect'], 
        default: 'explorer' 
    },
    learningProgress: {
        currentPhase: { type: Number, default: 1 }, // 1: DB, 2: API, 3: Auth
        completedModules: { type: [String], default: [] } // e.g., ["module_01"]
    },

    // --- SECURITY & SESSIONS ---
    refreshToken: {
        type: String,
    },
    lastLogin: {
        type: Date,
        default: Date.now
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
}, { timestamps: true });

// --- PASSWORD ENCRYPTION ---
// We use a "Pre-save" hook to hash passwords before they hit MongoDB Compass
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    // High-security salt rounds for production-grade auth
    const salt = await bcrypt.genSalt(12); 
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// --- METHODS ---

// Compare entered password with hashed password in DB
UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Generate Access Token (Short-lived: e.g., 15m)
UserSchema.methods.getSignedJwtToken = function() {
    return jwt.sign(
        { id: this._id, tier: this.tier }, 
        process.env.JWT_SECRET, 
        { expiresIn: process.env.JWT_EXPIRE || '15m' }
    );
};

// Generate Refresh Token (Long-lived: e.g., 7d)
// This will be stored in an HttpOnly cookie and in the DB
UserSchema.methods.getSignedRefreshToken = function() {
    return jwt.sign(
        { id: this._id }, 
        process.env.JWT_REFRESH_SECRET, 
        { expiresIn: process.env.JWT_REFRESH_EXPIRE || '7d' }
    );
};

module.exports = mongoose.model('User', UserSchema);