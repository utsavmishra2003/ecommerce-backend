const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authenticateToken = require('../middleware/auth');

router.use(authenticateToken);

router.post('/create', orderController.createOrder);
router.get('/', orderController.getOrderHistory);

module.exports = router;