import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const AdminNavbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user || user.role !== "System Administrator") {
    return null; // Or redirect
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:justify-start md:space-x-10">
          {/* Logo/Brand */}
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <Link to="/" className="flex items-center space-x-2">
              <i className="fas fa-store text-2xl text-indigo-600"></i>
              <span className="text-xl font-bold text-gray-900">Admin Panel</span>
            </Link>
          </div>

          {/* Navigation Links for Admin */}
          <div className="hidden md:flex items-center justify-end md:flex-1 lg:w-0 space-x-8">
            <Link to="/admin/users" className="text-base font-medium text-gray-500 hover:text-indigo-600 transition-colors">
              <i className="fas fa-users mr-1"></i>Users
            </Link>
            <Link to="/admin/stores" className="text-base font-medium text-gray-500 hover:text-indigo-600 transition-colors">
              <i className="fas fa-store mr-1"></i>Stores
            </Link>
            <Link to="/admin/dashboard" className="text-base font-medium text-gray-500 hover:text-indigo-600 transition-colors">
              <i className="fas fa-tachometer-alt mr-1"></i>Dashboard
            </Link>
          </div>

          {/* Auth Links */}
          <div className="hidden md:flex items-center justify-end space-x-4">
            <Link
              to="/update-password"
              className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              <i className="fas fa-key mr-1"></i>Update Password
            </Link>
            <button
              onClick={handleLogout}
              className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              <i className="fas fa-sign-out-alt mr-1"></i>Logout
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button className="bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
              <span className="sr-only">Open menu</span>
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;