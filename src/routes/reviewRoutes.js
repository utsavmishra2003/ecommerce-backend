const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const authenticateToken = require('../middleware/auth');

// Anyone can get reviews
router.get('/product/:productId', reviewController.getProductReviews);

// Only logged-in users can create a review
router.post('/create', authenticateToken, reviewController.createReview);

module.exports = router;