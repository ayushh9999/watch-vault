// Import JWT module for creating tokens
import jwt from 'jsonwebtoken';

// Function to generate JWT token and set it as an HTTP-only cookie
export const generateToken = (userId, res) => {
    // Create token payload with user ID
    const payload = { id: userId };
    // Sign the token with JWT secret and set expiration time
    const token = jwt.sign(payload, process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN });

    // Set JWT token as an HTTP-only cookie for secure storage
    res.cookie('jwt', token, {
        httpOnly: true,  // Cookie cannot be accessed by JavaScript (prevents XSS attacks)
        secure: process.env.NODE_ENV === 'production',  // Only send over HTTPS in production
        sameSite: 'strict',  // CSRF protection - cookie only sent to same site
        maxAge: 7 * 24 * 60 * 60 * 1000  // Cookie expires in 7 days
    });   
    
    // Return the token to send in response body if needed
    return token;
}