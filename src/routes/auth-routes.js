// Import required modules
import express from 'express';
import { register, login, logout } from '../controllers/auth-controller.js';

// Create a new Express router
const router = express.Router();

// POST /auth/register - Create a new user account
router.post('/register', register);
// POST /auth/login - Authenticate user and receive JWT token
router.post('/login', login);
// POST /auth/logout - Clear JWT token and logout user
router.post('/logout', logout);

// Export the router for use in the main app
export default router;