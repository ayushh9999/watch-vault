// Import JWT module for token verification
import jwt from 'jsonwebtoken';

// Middleware function to verify JWT token and authenticate requests
const authMiddleware = (req, res, next) => {
    try {
        // Extract token from cookies or Authorization header (Bearer token)
        const token = req.cookies.jwt || req.headers.authorization?.split(' ')[1];
        
        // If no token is found, return unauthorized error
        if (!token) {
            return res.status(401).json({ error: 'No token provided' });
        }

        // Verify the token using JWT secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Attach user ID from token to request object for use in subsequent handlers
        req.userId = decoded.id;
        // Call next middleware/route handler
        next();
    } catch (error) {
        // If token is invalid or expired, return unauthorized error
        return res.status(401).json({ error: 'Invalid token' });
    }
};

// Export the middleware for use in routes
export { authMiddleware };
