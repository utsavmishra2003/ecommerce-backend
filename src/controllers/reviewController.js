const Review = require('../models/reviewModel');

exports.createReview = (req, res) => {
    const userId = req.user.id;
    const reviewData = req.body;

    Review.create(userId, reviewData, (err, review) => {
        if (err) return res.status(500).json({ success: false, message: 'Failed to create review.' });
        res.status(201).json({ success: true, message: 'Review added successfully.', reviewId: review.id });
    });
};

exports.getProductReviews = (req, res) => {
    const { productId } = req.params;
    Review.findByProductId(productId, (err, reviews) => {
        if (err) return res.status(500).json({ success: false, message: 'Failed to fetch reviews.' });
        res.json({ success: true, reviews });
    });
};