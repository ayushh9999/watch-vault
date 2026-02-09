// Import required modules
import express from 'express';
import { config } from 'dotenv';
import {connectDB, disconnectDB} from './config/db.js';

// Load environment variables from .env file
config();

// Create Express application instance
const app = express();
const port = 3000;

// Connect to database
connectDB();

// Middleware for parsing request bodies
// Parse JSON requests
app.use(express.json());
// Parse URL-encoded requests
app.use(express.urlencoded({ extended: true }));

// Start the server and listen on the specified port
const server=app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// Handle unhandled promise rejections (async/await errors that weren't caught)
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    // Gracefully close the server and disconnect from database
    server.close(async() => {
        await disconnectDB();
        process.exit(1);
    });
});

// Handle uncaught exceptions (synchronous errors that weren't caught)
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    // Gracefully close the server and disconnect from database
    server.close(async() => {
        await disconnectDB();
        process.exit(1);
    });
});

// Handle graceful shutdown when process receives SIGTERM signal
process.on('SIGTERM', async() => {
    console.log('SIGTERM received, shutting down gracefully');
    server.close( async() => {
        await disconnectDB();
        process.exit(0);
    });
});

// Import all route modules
import movieRoutes from './routes/movie-routes.js'; 
import authRoutes from './routes/auth-routes.js';
import watchlistRoutes from './routes/watchlist-routes.js';

// Register routes with specific URL prefixes
// Authentication routes (register, login, logout)
app.use('/auth', authRoutes);
// Watchlist routes (add/remove/update movies in watchlist)
app.use('/watchlist', watchlistRoutes);
// Movie routes (CRUD operations for movies)
app.use('/movies', movieRoutes);