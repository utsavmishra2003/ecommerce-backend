const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');

exports.createOrder = (req, res) => {
    const userId = req.user.id;
    const { addressId } = req.body;

    if (!addressId) {
        return res.status(400).json({ success: false, message: 'Shipping address ID is required.' });
    }

    // 1. Get user's cart
    Cart.findOrCreateByUserId(userId, (err, cart) => {
        if (err) return res.status(500).json({ success: false, message: 'Error finding cart.' });

        Cart.getItems(cart.id, (err, items) => {
            if (err) return res.status(500).json({ success: false, message: 'Error fetching cart items.' });
            if (items.length === 0) {
                return res.status(400).json({ success: false, message: 'Cannot create order with an empty cart.' });
            }

            // 2. Calculate total amount
            const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            // 3. Create the order (the model handles transactions and stock checks)
            Order.create(userId, addressId, items, totalAmount, (err, result) => {
                if (err) {
                    if (err.message.includes('Insufficient stock')) {
                        return res.status(409).json({ success: false, message: err.message }); // 409 Conflict
                    }
                    return res.status(500).json({ success: false, message: 'Failed to create order.' });
                }
                res.status(201).json({ success: true, message: 'Order created successfully.', order: result });
            });
        });
    });
};

exports.getOrderHistory = (req, res) => {
    const userId = req.user.id;
    Order.findByUserId(userId, (err, orders) => {
        if (err) return res.status(500).json({ success: false, message: 'Error fetching order history.' });
        res.json({ success: true, orders });
    });
};