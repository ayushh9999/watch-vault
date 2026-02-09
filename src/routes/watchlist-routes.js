// Import required modules and middleware
import express from 'express';
import { addToWatchlist, removeFromWatchlist, updateWatchlistItem } from '../controllers/watchlist-controller.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { addToWatchlistSchema } from '../schemas/watchlistSchema.js';

// Create a new Express router
const router = express.Router();

// Apply authentication middleware to all routes in this router
// This ensures only authenticated users can access watchlist endpoints
router.use(authMiddleware);

// POST /watchlist - Add a movie to user's watchlist
// validateRequest middleware validates request body against addToWatchlistSchema
router.post('/', validateRequest(addToWatchlistSchema), addToWatchlist);

// DELETE /watchlist/:id - Remove a movie from user's watchlist
router.delete('/:id', removeFromWatchlist);

// PUT /watchlist/:id - Update watchlist entry (status, rating, notes)
router.put('/:id', updateWatchlistItem);

// Export the router for use in the main app
export default router;