# Store Rating Application

## 🎥 Demo Video

[Watch the demo video Store Rating Application](https://drive.google.com/drive/folders/15hB7fsJmFKp_0ug0KhodggPjDargkuvw?usp=sharing)

A comprehensive web application for managing and rating stores, built with a modern tech stack. The application supports multiple user roles including administrators, store owners, and regular users, providing a complete solution for store management.

## 🌟 Features

- **Multi-Role Authentication**: Support for System Administrators, Store Owners, and Normal Users
- **Store Management**: Create, view, and manage stores with detailed information
- **Rating System**: Users can submit and update ratings for stores
- **Admin Dashboard**: Comprehensive admin interface for system management
- **Store Dashboard**: Dedicated dashboard for store owners to monitor their store's performance
- **Responsive Design**: Modern, mobile-friendly user interface
- **Secure API**: JWT-based authentication with role-based access control

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MySQL** database
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React 19** with Vite
- **TailwindCSS** for styling
- **React Router** for navigation
- **Axios** for API communication

## 📁 Project Structure

```
store-rating-app/
├── backend/          # Backend API server
│   ├── README.md     # Backend documentation
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── ...
├── frontend/         # React frontend application
│   ├── README.md     # Frontend documentation
│   ├── src/
│   ├── public/
│   └── ...
└── README.md         # This file
```

## 👥 User Roles

| Role | Description | Permissions |
|------|-------------|-------------|
| **System Administrator** | Full system access | Create/manage users and stores, view all data, access admin dashboard |
| **Store Owner** | Store management | View store dashboard, monitor ratings and performance |
| **Normal User** | Standard access | Register, login, browse stores, submit ratings |

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- MySQL database
- npm or yarn package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd store-rating-app
   ```

2. **Set up the Backend:**
   - Navigate to backend directory: `cd backend`
   - Install dependencies: `npm install`
   - Configure environment variables (copy `.env.example` to `.env`)
   - Set up MySQL database
   - Start backend server: `npm run dev`

3. **Set up the Frontend:**
   - Navigate to frontend directory: `cd ../frontend` (or `cd storeAppliction-frontend`)
   - Install dependencies: `npm install`
   - Start development server: `npm run dev`

4. **Access the Application:**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

### Development

- Backend runs on port 5000
- Frontend runs on port 5173 (Vite default)
- Ensure both servers are running for full functionality

## 📖 Documentation

- **[Backend API Documentation] - Detailed API endpoints, authentication, and backend setup
- **[Frontend Documentation] - Frontend setup, components, and development guide

## 🔧 Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server


### Frontend
- `npm run dev` - Start Vite development server


