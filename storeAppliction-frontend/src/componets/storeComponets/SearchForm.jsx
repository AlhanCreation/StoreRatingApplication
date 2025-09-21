import React from 'react';

const SearchForm = ({
  searchName,
  setSearchName,
  searchAddress,
  setSearchAddress,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder
}) => {
  return (
    <div className="mb-5 bg-white p-4 py-3 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Search and Filter Stores</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-2">
          <label htmlFor="searchName" className="block text-sm font-medium text-gray-700">
            <i className="fas fa-search mr-1 text-indigo-500"></i>Search by Name
          </label>
          <input
            id="searchName"
            type="text"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="Store name"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="searchAddress" className="block text-sm font-medium text-gray-700">
            <i className="fas fa-map-marker-alt mr-1 text-green-500"></i>Search by Address
          </label>
          <input
            id="searchAddress"
            type="text"
            value={searchAddress}
            onChange={(e) => setSearchAddress(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="Address"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700">
            <i className="fas fa-sort mr-1 text-purple-500"></i>Sort By
          </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="name">Name</option>
            <option value="email">Email</option>
            <option value="address">Address</option>
            <option value="average_rating">Rating</option>
            <option value="total_ratings">Total Ratings</option>
            <option value="created_at">Created Date</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="sortOrder" className="block text-sm font-medium text-gray-700">
            <i className="fas fa-sort-amount-down mr-1 text-blue-500"></i>Sort Order
          </label>
          <select
            id="sortOrder"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full px-3 py-1.5 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="ASC">Ascending</option>
            <option value="DESC">Descending</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchForm;