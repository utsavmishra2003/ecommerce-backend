const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authenticateToken = require('../middleware/auth'); // Import the middleware

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected route - requires a valid token
// The authenticateToken function will run before authController.getProfile
router.get('/profile', authenticateToken, authController.getProfile);

module.exports = router;