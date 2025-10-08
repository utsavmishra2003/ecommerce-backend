const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products - Get all products with optional filtering
router.get('/', productController.getAllProducts);

// GET /api/products/:id - Get a single product by its ID
router.get('/:id', productController.getProductById);

module.exports = router;