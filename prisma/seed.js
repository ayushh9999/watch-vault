import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const createrId="qwertyuiop"

const movies = [
    {
        title : "Inception",
        director : "Christopher Nolan",
        releaseYear : 2010,
        genre : "Sci-Fi",
        rating : 8.8,
        creatorId : createrId
    },
    {
        title : "The Dark Knight",
        director : "Christopher Nolan",
        releaseYear : 2008,         
        genre : "Action",
        rating : 9.0,
        creatorId : createrId
    },
    {
        title : "Pulp Fiction",
        director : "Quentin Tarantino",
        releaseYear : 1994,
        genre : "Crime",
        rating : 8.9,
        creatorId : createrId
    },
    {
        title : "The Shawshank Redemption",
        director : "Frank Darabont",
        releaseYear : 1994,
        genre : "Drama",
        rating : 9.3,
        creatorId : createrId
    },
    {
        title : "The Godfather",
        director : "Francis Ford Coppola",
        releaseYear : 1972,
        genre : "Crime",
        rating : 9.2,
        creatorId : createrId
    },
    {
        title : "The Matrix",
        director : "Lana Wachowski, Lilly Wachowski",
        releaseYear : 1999,
        genre : "Sci-Fi",
        rating : 8.7,
        creatorId : createrId
    },
    {
        title : "Fight Club",
        director : "David Fincher",
        releaseYear : 1999,
        genre : "Drama",
        rating : 8.8,
        creatorId : createrId
    },
    {
        title : "Forrest Gump",
        director : "Robert Zemeckis",
        releaseYear : 1994,
        genre : "Drama",
        rating : 8.8,
        creatorId : createrId
    },
];

const main=async()=>{
    console.log("Seeding database...");
    for(const movie of movies){
        await prisma.movie.create({
            data : movie
        });
        console.log(`Created movie: ${movie.title}`);
    }
    console.log("Database seeded successfully");
}

main()
    .catch((err)=>{
        console.error("Error seeding database:", err);
        process.exit(1);
    })
    .finally(async()=>{
        await prisma.$disconnect();
    });