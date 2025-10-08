const Product = require('../models/productModel');

exports.getAllProducts = (req, res) => {
    // Options are extracted from query parameters (e.g., /api/products?page=2&limit=5)
    const options = {
        page: req.query.page,
        limit: req.query.limit,
        category: req.query.category,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        search: req.query.search,
        sortBy: req.query.sortBy
    };

    Product.getAll(options, (err, products) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Database query error.', error: err.message });
        }
        res.json({ success: true, products });
    });
};

exports.getProductById = (req, res) => {
    const { id } = req.params; // Get the ID from the URL path (e.g., /api/products/1)
    
    Product.findById(id, (err, product) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Database query error.' });
        }
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found.' });
        }
        res.json({ success: true, product });
    });
};