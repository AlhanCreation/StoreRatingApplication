# Store Rating Application - Backend

The backend for the Store Rating Application is built with Node.js and Express.js, providing RESTful APIs for user management, store management, and rating functionality.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Project Structure

```
backend/
├── config/
│   └── db.js             # Database connection configuration
├── controllers/
│   ├── authController.js
│   ├── ratingController.js
│   ├── storeController.js
│   └── userController.js
├── middleware/
│   ├── authMiddleware.js   # Authentication and authorization
│   └── errorMiddleware.js  # Error handling
├── models/
│   ├── Rating.js
│   ├── Store.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── ratingRoutes.js
│   ├── storeRoutes.js
│   └── userRoutes.js
├── services/
│   ├── ratingService.js
│   ├── storeService.js
│   └── userService.js
├── .env.example
├── package.json
└── server.js             # Main server entry point
```

## Dependencies

- `bcryptjs`: For hashing passwords
- `cors`: To enable Cross-Origin Resource Sharing
- `dotenv`: For managing environment variables
- `express`: The web application framework
- `express-validator`: For request data validation
- `jsonwebtoken`: For creating and verifying JSON Web Tokens (JWT)
- `mysql2`: The MySQL database driver
- `nodemon`: To automatically restart the server during development

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- MySQL database
- npm or yarn

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Configure your database connection and JWT secret
# Server Configuration
PORT=5000
# Database Configuration
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating_db
DB_PORT=3306
# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174

4. Start the development server:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### Authentication Endpoints (`/api/auth`)

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `PUT /api/auth/password` - Update password

### User Management Endpoints (`/api/users`)

- `GET /api/users/dashboard/stats` - Get system statistics
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `GET /api/users/{id}` - Get user by ID

### Store Management Endpoints (`/api/stores`)

- `GET /api/stores/dashboard` - Get store dashboard
- `GET /api/stores` - Get all stores
- `POST /api/stores` - Create new store
- `GET /api/stores/{id}` - Get store by ID
- `GET /api/stores/{id}/ratings` - Get store ratings

### Rating Management Endpoints (`/api/ratings`)

- `POST /api/ratings` - Submit rating
- `PUT /api/ratings` - Update rating
- `GET /api/ratings/store/{storeId}` - Get user rating for store

## User Roles

- **System Administrator**: Full access to create/manage users and stores
- **Store Owner**: Can view their store dashboard and ratings
- **Normal User**: Can register, login, view stores, and submit ratings

## Error Handling

The API returns standardized error responses with descriptive messages, error codes, and timestamps.