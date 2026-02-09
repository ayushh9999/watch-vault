// Import Zod for schema validation
import { z } from 'zod';

// Zod schema for validating add to watchlist request
// This schema defines the structure and validation rules for watchlist data
const addToWatchlistSchema = z.object({
    // movieId: Required string (cannot be empty)
    movieId: z.string().min(1, 'Movie ID is required'),
    // userId: Required string (cannot be empty)
    userId: z.string().min(1, 'User ID is required'),
    // status: Optional enum - movie can be watched, watching, or want to watch
    status: z.enum(['watched', 'watching', 'want_to_watch']).optional(),
    // rating: Optional number between 0 and 10
    rating: z.number().min(0).max(10).optional(),
    // notes: Optional string for user notes about the movie
    notes: z.string().optional()
});

// Export the schema for use in validation middleware
export { addToWatchlistSchema };
