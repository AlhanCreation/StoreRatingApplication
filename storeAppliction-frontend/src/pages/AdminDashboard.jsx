import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BaseService from "../services/BaseService";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await BaseService.get("/api/users/dashboard/stats");
        setStats(response.data);
      } catch (err) {
        setError("Failed to fetch dashboard stats");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-64">Loading...</div>;
  if (error) return <div className="text-red-500 text-center">{error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900">Total Users</h2>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{stats.totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900">Total Stores</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.totalStores}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900">Total Ratings</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">{stats.totalRatings}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/admin/register-user"
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded text-center"
        >
          Register User
        </Link>
        <Link
          to="/admin/create-store"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-center"
        >
          Create Store
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;