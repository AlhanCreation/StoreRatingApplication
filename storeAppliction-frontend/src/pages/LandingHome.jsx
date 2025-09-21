import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const LandingHome = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              <span className="block">Welcome to</span>
              <span className="block bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Store Rating App
              </span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-xl text-indigo-100">
              Discover, rate, and review your favorite stores. Join our community to share experiences and help others make informed choices.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              {!user ? (
                <>
                  <Link
                    to="/register"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-indigo-600 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                  >
                    <i className="fas fa-user-plus mr-2"></i>
                    Get Started
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors"
                  >
                    <i className="fas fa-sign-in-alt mr-2"></i>
                    Sign In
                  </Link>
                </>
              ) : (
                <Link
                  to="/storesList"
                  className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors"
                >
                  <i className="fas fa-tachometer-alt mr-2"></i>
                  Check our Stores
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Choose Our App?
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Rate stores easily and discover top-rated locations near you.
            </p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-indigo-100 mb-4">
                <i className="fas fa-star text-2xl text-indigo-600"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-900">Rate & Review</h3>
              <p className="mt-2 text-gray-500">Share your honest opinions about stores and services.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-indigo-100 mb-4">
                <i className="fas fa-map-marker-alt text-2xl text-indigo-600"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-900">Discover Stores</h3>
              <p className="mt-2 text-gray-500">Find nearby stores with ratings and detailed reviews.</p>
            </div>
            <div className="text-center">
              <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-indigo-100 mb-4">
                <i className="fas fa-users text-2xl text-indigo-600"></i>
              </div>
              <h3 className="text-lg font-medium text-gray-900">Community</h3>
              <p className="mt-2 text-gray-500">Join a community of users who value quality experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="bg-indigo-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900">Ready to Get Started?</h2>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Sign up today and start rating your favorite stores!
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                >
                  <i className="fas fa-arrow-right mr-2"></i>
                  Join Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default LandingHome;