# Store Rating Application Frontend

A modern React-based frontend application for a store rating system. This application supports multiple user roles including administrators, store owners, and regular users, allowing for comprehensive store management and rating functionality.

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and development server
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **JWT Decode** - JSON Web Token decoding
- **React Router DOM** - Client-side routing
- **React Hot Toast** - Toast notifications
- **React Rating** - Star rating component

## Features

- User authentication and authorization
- Role-based access control (Admin, Store Owner, User)
- Store creation and management
- Store rating and review system
- Admin dashboard for user and store management
- Responsive design with TailwindCSS

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd storeappliction-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run lint` - Run ESLint for code linting
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── components/
│   ├── adminComponents/     # Admin-specific components
│   │   ├── CreateStore.jsx
│   │   └── RegisterUser.jsx
│   ├── common/              # Shared components
│   │   ├── AdminNavbar.jsx
│   │   └── LandingPageNavBar.jsx
│   ├── layouts/             # Layout components
│   │   ├── AdminLayout.jsx
│   │   ├── LandingLayout.jsx
│   │   └── StoreLayout.jsx
│   └── storeComponents/     # Store-related components
│       ├── SearchForm.jsx
│       ├── StoreCard.jsx
│       └── StoreRating.jsx
├── contexts/
│   └── AuthContext.jsx      # Authentication context
├── pages/                   # Page components
│   ├── AdminDashboard.jsx
│   ├── AdminStoresList.jsx
│   ├── AdminUsersList.jsx
│   ├── LandingHome.jsx
│   ├── Login.jsx
│   ├── Logout.jsx
│   ├── NotFound.jsx
│   ├── Register.jsx
│   ├── StoreDashboard.jsx
│   ├── UpdatePassword.jsx
│   └── storePages/
│       ├── Store.jsx
│       └── StoreList.jsx
├── services/                # API service modules
│   ├── authService.js
│   ├── BaseService.js
│   └── storesServices.js
└── util/                    # Utility components
    ├── AdminPrivateRoute.jsx
    ├── PrivateRoute.jsx
    └── StoreOwnerPrivateRoute.jsx
```

## Dependencies

### Production Dependencies
- `@tailwindcss/vite`: ^4.1.13
- `axios`: ^1.12.2
- `jwt-decode`: ^4.0.0
- `react`: ^19.1.1
- `react-dom`: ^19.1.1
- `react-hot-toast`: ^2.6.0
- `react-rating`: ^2.0.5
- `react-router-dom`: ^7.9.1
- `tailwindcss`: ^4.1.13

### Development Dependencies
- `@eslint/js`: ^9.35.0
- `@types/react`: ^19.1.13
- `@types/react-dom`: ^19.1.9
- `@vitejs/plugin-react`: ^5.0.2
- `eslint`: ^9.35.0
- `eslint-plugin-react-hooks`: ^5.2.0
- `eslint-plugin-react-refresh`: ^0.4.20
- `globals`: ^16.4.0
- `vite`: ^7.1.6

## Environment Setup

Ensure you have the backend API running and update the API base URL in the services files if necessary. The application uses JWT for authentication, so configure your backend accordingly.


