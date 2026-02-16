const express = require('express');
const router = express.Router();
const { loginUser, refreshAccessToken,registerUser,logoutUser } = require('../controllers/authController.js'); // Make sure both are imported

router.post('/register', registerUser);
// Puraane routes
router.post('/login', loginUser);

// --- Step 3 ka naya route ---
router.post('/refresh-token', refreshAccessToken); 

router.post('/logout', logoutUser);

module.exports = router;