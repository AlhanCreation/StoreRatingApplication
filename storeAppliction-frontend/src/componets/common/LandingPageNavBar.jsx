import React, { useContext } from "react";
import { Link } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";
import { AuthContext } from "../../contexts/AuthContext";

const LandingPageNavBar = () => {
  const { user } = useContext(AuthContext);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:justify-start md:space-x-10">
          {/* Logo/Brand */}
          <div className="flex justify-start lg:w-0 lg:flex-1">
            <Link to="/" className="flex items-center space-x-2">
              <i className="fas fa-store text-2xl text-indigo-600"></i>
              <span className="text-xl font-bold text-gray-900">Store Rating</span>
            </Link>
          </div>

        {/* Navigation Links - Hidden on mobile, shown on desktop */}
                 <div className="hidden md:flex items-center justify-end md:flex-1 lg:w-0 space-x-8">
                   {user && user.role === "Normal User" && (
                     <Link to="/storesList" className="text-base font-medium text-gray-500 hover:text-indigo-600 transition-colors">
                       <i className="fas fa-store mr-1"></i>Stores
                     </Link>
                   )}
                 </div>
                 {/* Auth Links */}
          <div className="hidden md:flex items-center justify-end space-x-4">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <i className="fas fa-sign-in-alt mr-1"></i>Login
                </Link>
                <Link
                  to="/register"
                  className="text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md transition-colors"
                >
                  <i className="fas fa-user-plus mr-1"></i>Register
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-8">
                {/* <Link
                  to="/profile"
                  className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center"
                >
                  <i className="fas fa-user-circle text-indigo-600 mr-2"></i>
                  {user.name.split(" ")[0]}
                </Link> */}
                <Link
                  to="/update-password"
                  className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <i className="fas fa-key mr-1"></i>Update Password
                </Link>
                <Link
                  to="/logout"
                  className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <i className="fas fa-sign-out-alt mr-1"></i>Logout
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button - placeholder for now */}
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

export default LandingPageNavBar;