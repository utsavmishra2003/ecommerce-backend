const db = require('../config/database');

const Payment = {
    create: (paymentData, callback) => {
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');
            
            const sql = 'INSERT INTO Payments (orderId, transactionId, amount, paymentMethod) VALUES (?, ?, ?, ?)';
            db.run(sql, [paymentData.orderId, paymentData.transactionId, paymentData.amount, paymentData.method], function(err) {
                if (err) {
                    db.run('ROLLBACK');
                    return callback(err);
                }

                // After successful payment, update order status
                const updateOrderSql = "UPDATE Orders SET status = 'processing' WHERE id = ? AND status = 'pending'";
                db.run(updateOrderSql, [paymentData.orderId], (err) => {
                    if (err) {
                        db.run('ROLLBACK');
                        return callback(err);
                    }
                    db.run('COMMIT');
                    callback(null, { id: this.lastID });
                });
            });
        });
    }
};

module.exports = Payment;