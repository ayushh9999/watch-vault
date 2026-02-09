// Import required modules and utilities
import { error } from "console";
import bcrypt from 'bcryptjs';
import { prisma } from "../config/db.js";
import { generateToken } from "../utils/generateToken.js";

// REGISTER CONTROLLER - Creates a new user account
const register = async (req, res) => {
    // Extract user data from request body
    const { name, email, password } = req.body;

    // Check if user with this email already exists
    const userExists = await prisma.user.findUnique({
        where : { email : email }
    })
    if(userExists){
        return  res.status(400).json({ error : 'User already exists'});
    }

    // Hash the password for security
    const salt= await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user in database
    const user = await prisma.user.create({
        data : {
            name : name,
            email : email,
            password : hashedPassword
        }
    });

    // Generate JWT token for the new user
    const token = generateToken(user.id, res);

    // Return success response with user data and token
    res.status(201).json({staus: 'success',
         data : { user:{id: user.id,
                        name: user.name,
                        email: user.email}, token}
    });
};

// LOGIN CONTROLLER - Authenticates a user and returns a token
const login = async (req, res) => {
    // Extract email and password from request body
    const { email, password } = req.body;

    // Find user by email
    const user = await prisma.user.findUnique({
        where : { email : email }
    });
    // Return error if user not found
    if(!user){
        return res.status(400).json({ error : 'Invalid credentials'});
    }

    // Compare provided password with stored hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    // Return error if password is incorrect
    if(!isPasswordValid){
        return res.status(400).json({ error : 'Invalid credentials'});
    }

    // Generate JWT token for the user
    const token = generateToken(user.id, res);

    // Return success response with user data and token
    res.status(200).json({ status : 'success',
        data : { user:{id: user.id,
                       email: user.email},
                       token} 
    });
};
    
// LOGOUT CONTROLLER - Removes user authentication by clearing JWT cookie
const logout = (req, res) => {
    // Clear the JWT cookie
    res.clearCookie('jwt', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    });
    // Return success message
    res.status(200).json({ status : 'success', message : 'Logged out successfully' });
}

// Export all authentication controllers
export { register, login, logout };
