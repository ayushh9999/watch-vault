// Import Prisma client for database operations
import { prisma } from '../config/db.js';

// ADD TO WATCHLIST CONTROLLER - Adds a movie to user's watchlist
const addToWatchlist = async (req, res) => {
    // Extract movie and user details from request body
    const { movieId, status , rating , notes, userId } = req.body;

    // Verify that the movie exists in the database
    const movie = await prisma.movie.findUnique({
        where : { id : movieId }
    });
    if(!movie){
        return res.status(404).json({ error : 'Movie not found'});
    }

    // Check if movie is already in user's watchlist
    const existingInWatchlist = await prisma.watchlist.findFirst({
        where : { userId_movieId :
             { userId : userId,
                 movieId : movieId } }
    });
    if(existingInWatchlist){
        return res.status(400).json({ error : 'Movie already in watchlist'});
    }

    // Create new watchlist entry
    const watchlistEntry = await prisma.watchlist.create({
        data : {
            userId : userId,
            movieId : movieId,
            status : status,
            rating : rating,
            notes : notes
        }
    });

    // Return the created watchlist entry
    res.status(201).json({ status : 'success', data : { watchlistEntry } });
};

// UPDATE WATCHLIST ITEM CONTROLLER - Updates an existing watchlist entry
const updateWatchlistItem = async (req, res) => {
    // Extract watchlist entry ID from URL parameters
    const { id } = req.params;
    // Extract updated fields from request body
    const { status, rating, notes } = req.body;

    // Verify that the watchlist entry exists
    const watchlistEntry = await prisma.watchlist.findUnique({
        where : { id : parseInt(id) }
    });
    if(!watchlistEntry){
        return res.status(404).json({ error : 'Watchlist entry not found'});
    }

    // Update the watchlist entry with new values
    const updatedEntry = await prisma.watchlist.update({
        where : { id : parseInt(id) },
        data : {
            status : status,
            rating : rating,
            notes : notes
        }
    });

    // Return the updated watchlist entry
    res.status(200).json({ status : 'success', data : { updatedEntry } });
};

// REMOVE FROM WATCHLIST CONTROLLER - Deletes a movie from user's watchlist
const removeFromWatchlist = async (req, res) => {
    // Extract watchlist entry ID from URL parameters
    const { id } = req.params;

    // Verify that the watchlist entry exists
    const watchlistEntry = await prisma.watchlist.findUnique({
        where : { id : parseInt(id) }
    });
    if(!watchlistEntry){
        return res.status(404).json({ error : 'Watchlist entry not found'});
    }

    // Delete the watchlist entry from database
    await prisma.watchlist.delete({
        where : { id : parseInt(id) }
    });

    // Return success message
    res.status(200).json({ status : 'success', message : 'Removed from watchlist' });
};

// Export all watchlist controllers
export { addToWatchlist, updateWatchlistItem, removeFromWatchlist };

export { addToWatchlist, updateWatchlistItem, removeFromWatchlist };