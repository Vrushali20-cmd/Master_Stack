const User = require('../models/User');

exports.updateProgress = async (req, res, next) => {
    try {
        const { moduleId, lessonId } = req.body;
        const user = await User.findById(req.user.id);

        user.learningProgress.currentModule = moduleId;

        if (!user.learningProgress.completedModules.includes(moduleId)) {
            user.learningProgress.completedModules.push(moduleId);
        }

        const totalModulesAvailable = 6; // Tune 6 modules banaye hain toh 6 kar de isse
        const completedCount = user.learningProgress.completedModules.length;
        
        user.learningProgress.totalPercentage = Math.round((completedCount / totalModulesAvailable) * 100);

        await user.save();
        res.status(200).json({ success: true, progress: user.learningProgress });
    } catch (error) {
        next(error);
    }
};


// 🚩 YE WALA MISSING THA BHAI:
exports.getProgress = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select('learningProgress');
        
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ 
            success: true, 
            // Hum frontend ko wahi format bhej rahe hain jo wo expect kar raha hai
            progress: user.learningProgress.completedModules 
        });
    } catch (error) {
        next(error);
    }
};

// controllers/progressController.js

exports.resetProgress = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // 🧹 Sab kuch saaf (Reset) kar do
        user.learningProgress.completedModules = [];
        user.learningProgress.totalPercentage = 0;
        user.learningProgress.currentModule = "";

        await user.save();
        
        res.status(200).json({ 
            success: true, 
            message: "Progress has been reset to 0%. Start fresh!",
            progress: user.learningProgress 
        });
    } catch (error) {
        next(error);
    }
};