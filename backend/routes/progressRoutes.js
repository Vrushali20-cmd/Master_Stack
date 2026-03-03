// routes/progressRoutes.js
const express = require('express');
const router = express.Router();
const { updateProgress, getProgress,resetProgress } = require('../controllers/progressController'); // 👈 getProgress add kiya
const { protect } = require('../middleware/authMiddleware');

// 1. Progress Update karne ke liye (Already there)
router.post('/update', protect, updateProgress); 

// 2. Progress GET karne ke liye (Ye chahiye module locking ke liye)
router.get('/me', protect, getProgress); 

router.post('/reset', protect, resetProgress);


module.exports = router;