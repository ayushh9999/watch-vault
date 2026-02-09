import {z} from 'zod';

export const addToWatchlistSchema = z.object({
    movieId: z.string().nonempty('Movie ID is required'),
    title: z.string().nonempty('Title is required'),
    releaseDate: z.string().nonempty('Release date is required'),
    rating: z.number().min(0, 'Rating must be at least 0').max(10, 'Rating must be at most 10'),
    review: z.string().optional(),
});

export {addToWatchlistSchema};