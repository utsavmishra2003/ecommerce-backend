const Cart = require('../models/cartModel');

// Helper function to get or create cart
const getCart = (req, res, callback) => {
    const userId = req.user.id;
    Cart.findOrCreateByUserId(userId, (err, cart) => {
        if (err) {
            return res.status(500).json({ success: false, message: 'Database error finding cart.' });
        }
        callback(cart);
    });
};

exports.addItemToCart = (req, res) => {
    const { productId, quantity } = req.body;
    if (!productId || !quantity || quantity < 1) {
        return res.status(400).json({ success: false, message: 'Product ID and a valid quantity are required.' });
    }

    getCart(req, res, (cart) => {
        Cart.addItem(cart.id, productId, quantity, (err) => {
            if (err) return res.status(500).json({ success: false, message: 'Error adding item to cart.' });
            res.status(200).json({ success: true, message: 'Item added to cart successfully.' });
        });
    });
};

exports.getCart = (req, res) => {
    getCart(req, res, (cart) => {
        Cart.getItems(cart.id, (err, items) => {
            if (err) return res.status(500).json({ success: false, message: 'Error fetching cart items.' });
            
            // Calculate total
            const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            res.json({ success: true, items, total: total.toFixed(2) });
        });
    });
};

exports.updateCartItem = (req, res) => {
    const { itemId } = req.params;
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
        return res.status(400).json({ success: false, message: 'A valid quantity is required.' });
    }

    Cart.updateItemQuantity(itemId, quantity, function(err) {
        if (err) return res.status(500).json({ success: false, message: 'Error updating cart item.' });
        if (this.changes === 0) return res.status(404).json({ success: false, message: 'Cart item not found.' });
        res.json({ success: true, message: 'Cart item updated.' });
    });
};

exports.removeCartItem = (req, res) => {
    const { itemId } = req.params;
    Cart.removeItem(itemId, function(err) {
        if (err) return res.status(500).json({ success: false, message: 'Error removing cart item.' });
        if (this.changes === 0) return res.status(404).json({ success: false, message: 'Cart item not found.' });
        res.json({ success: true, message: 'Cart item removed.' });
    });
};

exports.clearCart = (req, res) => {
    getCart(req, res, (cart) => {
        Cart.clearCart(cart.id, (err) => {
            if (err) return res.status(500).json({ success: false, message: 'Error clearing cart.' });
            res.json({ success: true, message: 'Cart cleared.' });
        });
    });
};