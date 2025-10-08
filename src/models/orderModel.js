const db = require('../config/database');
const { generateOrderId } = require('../utils/helpers');

const Order = {
    create: (userId, addressId, items, totalAmount, callback) => {
        // Use a transaction to ensure all queries succeed or none do
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');

            // 1. Create the Order
            const orderId = generateOrderId();
            const orderSql = 'INSERT INTO Orders (orderId, userId, addressId, totalAmount, status) VALUES (?, ?, ?, ?, ?)';
            db.run(orderSql, [orderId, userId, addressId, totalAmount, 'pending'], function(err) {
                if (err) {
                    db.run('ROLLBACK');
                    return callback(err);
                }
                const newOrderId = this.lastID;

                // 2. Create OrderItems and Update Product Stock
                const itemPromises = items.map(item => {
                    return new Promise((resolve, reject) => {
                        // Insert into OrderItems
                        const itemSql = 'INSERT INTO OrderItems (orderId, productId, quantity, priceAtPurchase) VALUES (?, ?, ?, ?)';
                        db.run(itemSql, [newOrderId, item.productId, item.quantity, item.price], (err) => {
                            if (err) return reject(err);

                            // Update stock in Products table
                            const stockSql = 'UPDATE Products SET stock = stock - ? WHERE id = ? AND stock >= ?';
                            db.run(stockSql, [item.quantity, item.productId, item.quantity], function(err) {
                                if (err) return reject(err);
                                if (this.changes === 0) return reject(new Error('Insufficient stock for product ID ' + item.productId));
                                resolve();
                            });
                        });
                    });
                });

                Promise.all(itemPromises)
                    .then(() => {
                        // 3. Clear the user's cart
                        const clearCartSql = 'DELETE FROM CartItems WHERE cartId IN (SELECT id FROM Carts WHERE userId = ?)';
                        db.run(clearCartSql, [userId], (err) => {
                            if (err) {
                                db.run('ROLLBACK');
                                return callback(err);
                            }
                            db.run('COMMIT');
                            callback(null, { orderId });
                        });
                    })
                    .catch(err => {
                        db.run('ROLLBACK');
                        callback(err);
                    });
            });
        });
    },

    findByUserId: (userId, callback) => {
        const sql = 'SELECT id, orderId, totalAmount, status, createdAt FROM Orders WHERE userId = ? ORDER BY createdAt DESC';
        db.all(sql, [userId], callback);
    }
};

module.exports = Order;