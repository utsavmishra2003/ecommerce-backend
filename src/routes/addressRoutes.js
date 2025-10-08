const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');
const authenticateToken = require('../middleware/auth');

router.use(authenticateToken);

router.post('/', addressController.addAddress);
router.get('/', addressController.getAddresses);

module.exports = router;