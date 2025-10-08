const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    // Get token from the Authorization header, which looks like "Bearer TOKEN"
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) {
        // 401 Unauthorized - No token provided
        return res.status(401).json({ success: false, message: 'No token provided.' });
    }

    // Verify the token
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            // 403 Forbidden - Token is no longer valid
            return res.status(403).json({ success: false, message: 'Token is invalid or has expired.' });
        }
        // If token is valid, attach the decoded user payload to the request object
        req.user = user;
        next(); // Move on to the next middleware or the route handler
    });
};

module.exports = authenticateToken;