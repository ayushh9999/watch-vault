# 🎬 WatchVault API

> A powerful RESTful API for managing your personal movie watchlist built with Node.js, Express, and Prisma.

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-blue.svg)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7.x-blue.svg)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue.svg)](https://www.postgresql.org/)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Environment Variables](#-environment-variables)
- [Database Schema](#-database-schema)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)

## ✨ Features

- 🔐 **Authentication & Authorization** - Secure JWT-based authentication
- 🎥 **Movie Management** - Full CRUD operations for movies
- 📝 **Personal Watchlist** - Add, update, and remove movies from your watchlist
- ⭐ **Rating System** - Rate movies from 0-10
- 📊 **Watch Status** - Track movies as watched, watching, or want to watch
- 💬 **Movie Notes** - Add personal notes to your watchlist entries
- 🔒 **Secure Cookies** - HTTP-only cookies for enhanced security
- ✅ **Input Validation** - Zod schema validation for all requests
- 🗃️ **PostgreSQL Database** - Reliable and scalable data storage

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Zod
- **Password Hashing:** bcryptjs

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/ayushh9999/watch-vault.git
cd watch-vault
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/watchvault"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
NODE_ENV="development"
```

4. **Run database migrations**
```bash
npx prisma migrate dev
```

5. **Seed the database (optional)**
```bash
npm run seed:movies
```

6. **Start the development server**
```bash
npm run dev
```

The server will start on `http://localhost:3000` 🎉

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Create a new user account | ❌ |
| POST | `/auth/login` | Login and receive JWT token | ❌ |
| POST | `/auth/logout` | Logout and clear JWT cookie | ❌ |

#### Register User
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

### Movies

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/movies` | Get all movies | ❌ |
| POST | `/movies` | Create a new movie | ❌ |
| PUT | `/movies` | Update a movie | ❌ |
| DELETE | `/movies` | Delete a movie | ❌ |

### Watchlist

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/watchlist` | Add movie to watchlist | ✅ |
| PUT | `/watchlist/:id` | Update watchlist entry | ✅ |
| DELETE | `/watchlist/:id` | Remove from watchlist | ✅ |

#### Add to Watchlist
```bash
POST /watchlist
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "movieId": "movie-uuid",
  "userId": "user-uuid",
  "status": "want_to_watch",
  "rating": 8.5,
  "notes": "Recommended by a friend"
}
```

**Status Options:**
- `watched` - Already watched
- `watching` - Currently watching
- `want_to_watch` - Planning to watch

## 🔑 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET` | Secret key for JWT signing | `your-secret-key-here` |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` (7 days) |
| `NODE_ENV` | Environment mode | `development` or `production` |

## 🗄️ Database Schema

### User
```prisma
model User {
  id          String      @id @default(uuid())
  name        String
  email       String      @unique
  password    String
  watchlists  Watchlist[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}
```

### Movie
```prisma
model Movie {
  id          String      @id @default(uuid())
  title       String
  genre       String
  releaseYear Int
  watchlists  Watchlist[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}
```

### Watchlist
```prisma
model Watchlist {
  id        Int      @id @default(autoincrement())
  userId    String
  movieId   String
  status    String?
  rating    Float?
  notes     String?
  user      User     @relation(fields: [userId], references: [id])
  movie     Movie    @relation(fields: [movieId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@unique([userId, movieId])
}
```

## 📁 Project Structure

```
watch-vault/
├── src/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── auth-controller.js # Authentication logic
│   │   └── watchlist-controller.js # Watchlist operations
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT authentication
│   │   └── validateRequest.js # Request validation
│   ├── routes/
│   │   ├── auth-routes.js     # Auth endpoints
│   │   ├── movie-routes.js    # Movie endpoints
│   │   └── watchlist-routes.js # Watchlist endpoints
│   ├── schemas/
│   │   └── watchlistSchema.js # Zod validation schemas
│   ├── utils/
│   │   └── generateToken.js   # JWT token generation
│   └── server.js              # Application entry point
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── migrations/            # Database migrations
├── .env                       # Environment variables
├── package.json
└── README.md
```

## 🔒 Security Features

- 🔐 **Password Hashing** - Bcrypt with salt rounds
- 🍪 **HTTP-only Cookies** - Prevents XSS attacks
- 🛡️ **CSRF Protection** - SameSite cookie attribute
- 🔑 **JWT Authentication** - Secure token-based auth
- ✅ **Input Validation** - Zod schema validation
- 🚫 **Error Handling** - Graceful error management

## 🧪 Development

### Available Scripts

```bash
# Start development server with auto-reload
npm run dev

# Seed database with sample movies
npm run seed:movies

# Run Prisma Studio (Database GUI)
npx prisma studio
```

### Running Prisma Studio

Prisma Studio provides a visual interface to view and edit your database:

```bash
npx prisma studio
```

Visit `http://localhost:5555` to access the interface.

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Ayush Mondal**

- GitHub: [@ayushh9999](https://github.com/ayushh9999)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/ayushh9999/watch-vault/issues).

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⭐ Show your support

Give a ⭐️ if this project helped you!

---

Made with ❤️ by Ayush Mondal
