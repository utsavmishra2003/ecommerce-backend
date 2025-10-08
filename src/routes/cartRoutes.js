const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authenticateToken = require('../middleware/auth');

// Apply authentication middleware to all cart routes
router.use(authenticateToken);

// Routes
router.get('/', cartController.getCart);
router.post('/add', cartController.addItemToCart);
router.put('/update/:itemId', cartController.updateCartItem);
router.delete('/remove/:itemId', cartController.removeCartItem);
router.delete('/clear', cartController.clearCart);

module.exports = router;