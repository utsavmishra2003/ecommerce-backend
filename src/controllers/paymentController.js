const Payment = require('../models/paymentModel');
const db = require('../config/database');

exports.processPayment = (req, res) => {
    // The request body correctly sends the user-friendly orderId string
    const { orderId, paymentDetails } = req.body; 
    
    // CORRECTED: We now search the database using the 'orderId' column, not 'id'.
    // We also select the numeric 'id' so we can use it later.
    db.get('SELECT id, totalAmount FROM Orders WHERE orderId = ?', [orderId], (err, order) => {
        if (err || !order) {
            return res.status(404).json({ success: false, message: 'Order not found.' });
        }

        const mockTransactionId = `txn_${Date.now()}`;
        const paymentData = {
            // We use the numeric order.id for the foreign key relationship
            orderId: order.id, 
            transactionId: mockTransactionId,
            amount: order.totalAmount,
            method: paymentDetails.method || 'card'
        };

        Payment.create(paymentData, (err, payment) => {
            if (err) return res.status(500).json({ success: false, message: 'Payment processing failed.' });
            res.json({ success: true, transactionId: mockTransactionId, message: 'Payment successful' });
        });
    });
};