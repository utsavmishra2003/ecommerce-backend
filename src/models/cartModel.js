const db = require('../config/database');

const Cart = {
    // Find a user's cart, or create one if it doesn't exist
    findOrCreateByUserId: (userId, callback) => {
        const findSql = 'SELECT * FROM Carts WHERE userId = ?';
        db.get(findSql, [userId], (err, cart) => {
            if (err) return callback(err);
            if (cart) return callback(null, cart);

            // If no cart, create one
            const createSql = 'INSERT INTO Carts (userId) VALUES (?)';
            db.run(createSql, [userId], function(err) {
                if (err) return callback(err);
                // Return the newly created cart
                db.get(findSql, [userId], callback);
            });
        });
    },

    // Add an item to the cart or update its quantity if it already exists
    addItem: (cartId, productId, quantity, callback) => {
        const findItemSql = 'SELECT * FROM CartItems WHERE cartId = ? AND productId = ?';
        db.get(findItemSql, [cartId, productId], (err, item) => {
            if (err) return callback(err);

            if (item) {
                // Item exists, update quantity
                const newQuantity = item.quantity + quantity;
                const updateSql = 'UPDATE CartItems SET quantity = ? WHERE id = ?';
                db.run(updateSql, [newQuantity, item.id], callback);
            } else {
                // Item does not exist, insert new
                const insertSql = 'INSERT INTO CartItems (cartId, productId, quantity) VALUES (?, ?, ?)';
                db.run(insertSql, [cartId, productId, quantity], callback);
            }
        });
    },

    // Get all items in a user's cart
    getItems: (cartId, callback) => {
        const sql = `
            SELECT ci.id, ci.quantity, p.id as productId, p.name, p.price, p.stock
            FROM CartItems ci
            JOIN Products p ON ci.productId = p.id
            WHERE ci.cartId = ?
        `;
        db.all(sql, [cartId], callback);
    },

    // Update the quantity of a specific item in the cart
    updateItemQuantity: (itemId, quantity, callback) => {
        const sql = 'UPDATE CartItems SET quantity = ? WHERE id = ?';
        db.run(sql, [quantity, itemId], callback);
    },

    // Remove an item from the cart
    removeItem: (itemId, callback) => {
        const sql = 'DELETE FROM CartItems WHERE id = ?';
        db.run(sql, [itemId], callback);
    },

    // Clear all items from a cart
    clearCart: (cartId, callback) => {
        const sql = 'DELETE FROM CartItems WHERE cartId = ?';
        db.run(sql, [cartId], callback);
    }
};

module.exports = Cart;