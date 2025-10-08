const db = require('../config/database');

const Review = {
    create: (userId, reviewData, callback) => {
        const sql = 'INSERT INTO Reviews (productId, userId, rating, title, comment) VALUES (?, ?, ?, ?, ?)';
        const params = [reviewData.productId, userId, reviewData.rating, reviewData.title, reviewData.comment];
        db.run(sql, params, function(err) {
            callback(err, { id: this.lastID });
        });
    },

    findByProductId: (productId, callback) => {
        const sql = `
            SELECT r.id, r.rating, r.title, r.comment, r.createdAt, u.name as userName
            FROM Reviews r
            JOIN Users u ON r.userId = u.id
            WHERE r.productId = ?
            ORDER BY r.createdAt DESC
        `;
        db.all(sql, [productId], callback);
    }
};

module.exports = Review;