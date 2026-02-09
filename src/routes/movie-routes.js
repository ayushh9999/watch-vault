// Import required modules
import express from 'express';

// Create a new Express router
const router = express.Router();

// GET /movies - Retrieve list of all movies
router.get('/', (req, res) => {
  res.json({ httpMethod: 'GET', message: 'List of movies' });
});

// POST /movies - Create a new movie
router.post('/', (req, res) => {
  res.json({ httpMethod: 'POST', message: 'Create a new movie' });
});

// PUT /movies - Update an existing movie
router.put('/', (req, res) => {
  res.json({ httpMethod: 'PUT', message: 'Update a movie' });
});

// DELETE /movies - Delete a movie
router.delete('/', (req, res) => {
  res.json({ httpMethod: 'DELETE', message: 'Delete a movie' });
});

// Export the router for use in the main app
export default router;