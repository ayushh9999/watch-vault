// Import Prisma Client and PostgreSQL adapter
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pkg from "pg";
const { Pool } = pkg;
import "dotenv/config";

// Create a connection pool to PostgreSQL database
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// Create Prisma adapter using the PostgreSQL pool
const adapter = new PrismaPg(pool);

// Initialize Prisma Client with the adapter and logging configuration
const prisma = new PrismaClient({
    adapter,
    // Enable detailed logging in development, only errors in production
    log :
     process.env.NODE_ENV === 'development' 
     ? ['query', 'warn', 'error'] 
     : ['error']
    }
);

// Function to establish database connection
const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log('Connected to the database');
    } catch (error) {
        console.error(`Database connection error: ${error}`);  
        process.exit(1);
      }
};

// Function to disconnect from database
const disconnectDB = async () => {
    await prisma.$disconnect();
};

// Export functions and prisma client for use in other modules
export { connectDB, disconnectDB , prisma };