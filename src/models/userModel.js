const db = require('../config/database');
const bcrypt = require('bcryptjs');

const User = {
    create: (newUser, callback) => {
        // Hash password before saving
        bcrypt.hash(newUser.password, 10, (err, hash) => {
            if (err) return callback(err);
            const sql = 'INSERT INTO Users (name, email, password, phone) VALUES (?, ?, ?, ?)';
            db.run(sql, [newUser.name, newUser.email, hash, newUser.phone], function(err) {
                callback(err, { id: this.lastID });
            });
        });
    },

    findByEmail: (email, callback) => {
        const sql = 'SELECT * FROM Users WHERE email = ?';
        db.get(sql, [email], (err, user) => {
            callback(err, user);
        });
    },

    findById: (id, callback) => {
        const sql = 'SELECT id, name, email, phone, role FROM Users WHERE id = ?';
        db.get(sql, [id], (err, user) => {
            callback(err, user);
        });
    }
};

module.exports = User;