const db = require('../config/database');

const Address = {
    create: (userId, addressData, callback) => {
        const sql = 'INSERT INTO Addresses (userId, fullName, phone, addressLine1, addressLine2, city, state, zipCode, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
        const params = [userId, addressData.fullName, addressData.phone, addressData.addressLine1, addressData.addressLine2, addressData.city, addressData.state, addressData.zipCode, addressData.country];
        db.run(sql, params, function(err) {
            callback(err, { id: this.lastID });
        });
    },

    findByUserId: (userId, callback) => {
        const sql = 'SELECT * FROM Addresses WHERE userId = ?';
        db.all(sql, [userId], callback);
    },
    
    // Add update and delete functions as needed later
};

module.exports = Address;