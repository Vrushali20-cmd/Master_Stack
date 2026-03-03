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
        select: false 
    },
    tier: { 
        type: String, 
        enum: ['explorer', 'architect'], 
        default: 'explorer' 
    },
    learningProgress: {
        currentModule: { type: String, default: "database-101" },
        completedModules: [{ type: String }],
        totalPercentage: { type: Number, default: 0 }
    },
    refreshToken: { type: String },
    lastLogin: { type: Date, default: Date.now }
}, { timestamps: true });

// --- PASSWORD ENCRYPTION ---
UserSchema.pre('save', async function() {
    if (!this.isModified('password')) return;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// --- METHODS ---
UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// User model ke method mein:
UserSchema.methods.getSignedJwtToken = function() {
    return jwt.sign(
        { id: this._id }, 
        process.env.JWT_ACCESS_SECRET, // <--- YE NAAM .ENV SE MATCH HONA CHAHIYE
        { expiresIn: '1d' }
    );
};

UserSchema.methods.getSignedRefreshToken = function() {
    return jwt.sign(
        { id: this._id }, 
        process.env.JWT_REFRESH_SECRET || 'SUPER_SECRET_REFRESH_KEY_456', 
        { expiresIn: '30d' }
    );
};

module.exports = mongoose.model('User', UserSchema);