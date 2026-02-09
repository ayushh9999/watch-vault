export const validateRequest = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        if(!result.success){
            const formattedErrors = result.error.format();
            
            const flatErrors= Object.values(formattedErrors)
            .flat()
            .filter(Boolean) // Remove undefined values
            .map((err) => err._errors)
            .flat(); // Flatten the array of error messages

            console.log(flatErrors);
            return res.status(400).json({ message: flatErrors.join(', ') });
        }
        next()
    };
};

export default validateRequest; 