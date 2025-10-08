const Address = require('../models/addressModel');

exports.addAddress = (req, res) => {
    const userId = req.user.id;
    const addressData = req.body;

    // Basic validation
    if (!addressData.fullName || !addressData.phone || !addressData.addressLine1 || !addressData.city || !addressData.zipCode) {
        return res.status(400).json({ success: false, message: 'Please provide all required address fields.' });
    }

    Address.create(userId, addressData, (err, address) => {
        if (err) return res.status(500).json({ success: false, message: 'Error saving address.' });
        res.status(201).json({ success: true, message: 'Address added successfully.', addressId: address.id });
    });
};

exports.getAddresses = (req, res) => {
    const userId = req.user.id;
    Address.findByUserId(userId, (err, addresses) => {
        if (err) return res.status(500).json({ success: false, message: 'Error fetching addresses.' });
        res.json({ success: true, addresses });
    });
};