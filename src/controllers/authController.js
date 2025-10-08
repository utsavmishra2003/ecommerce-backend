const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
exports.getProfile = (req, res) => {
    // The user ID is attached to req.user by the authenticateToken middleware
    const userId = req.user.id;

    User.findById(userId, (err, user) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error.' });
        if (!user) return res.status(404).json({ success: false, message: 'User not found.' });

        res.json({ success: true, user });
    });
};
exports.register = (req, res) => {
    const { name, email, password, phone } = req.body;

    // Basic validation
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' });
    }

    User.findByEmail(email, (err, user) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error.' });
        if (user) return res.status(409).json({ success: false, message: 'Email already exists.' });

        const newUser = { name, email, password, phone };
        User.create(newUser, (err, result) => {
            if (err) return res.status(500).json({ success: false, message: 'Error registering user.' });
            res.status(201).json({ success: true, message: 'User registered successfully', userId: result.id });
        });
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide email and password.' });
    }

    User.findByEmail(email, (err, user) => {
        if (err) return res.status(500).json({ success: false, message: 'Database error.' });
        if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials.' });

        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) return res.status(500).json({ success: false, message: 'Error comparing passwords.' });
            if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid credentials.' });

            const payload = { id: user.id, role: user.role };
            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

            res.json({
                success: true,
                token: 'Bearer ' + token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            });
        });
    });
};