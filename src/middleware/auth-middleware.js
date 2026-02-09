import jwt from 'jsonwebtoken';
import { prisma } from '../prismaClient.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/generateToken.js';


//read the toekn from the request
//verify the token
const authMiddleware = async (req, res, next) => {
    console.log('authMiddleware called');
    
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    else if (req.cookies && req.cookies.jwt) {
        token = req.cookies.jwt;
    }

    if (!token) {
        return res.status(401).json({ error: 'Not authorized, no token' });
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await prisma.user.findUnique({ where: { id: decoded.id } });
        if (!req.user) {
            return res.status(401).json({ error: 'user no longer exists' });
        }
        next();
    } catch (error) {
        console.error('Token verification failed:', error);
        res.status(401).json({ error: 'Not authorized, token failed' });
    }

};

export default authMiddleware;