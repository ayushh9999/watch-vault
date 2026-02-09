// Middleware factory function to validate request body against a Zod schema
const validateRequest = (schema) => {
    // Return the actual middleware function
    return (req, res, next) => {
        try {
            // Validate request body using the provided Zod schema
            const validated = schema.parse(req.body);
            // Replace request body with validated data
            req.body = validated;
            // Call next middleware/route handler
            next();
        } catch (error) {
            // If validation fails, return 400 error with validation details
            return res.status(400).json({ 
                error: 'Validation failed', 
                details: error.errors 
            });
        }
    };
};

// Export the middleware for use in routes
export { validateRequest };
