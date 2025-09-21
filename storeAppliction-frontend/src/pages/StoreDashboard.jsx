import React, { useState, useEffect } from "react";
import { getStoreDashboard } from "../services/storesServices";

const StoreDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const dashboardData = await getStoreDashboard();
        setData(dashboardData);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-64">Loading...</div>;
  if (error) return <div className="text-red-500 text-center">{error}</div>;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star text-yellow-400"></i>);
    }
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-yellow-400"></i>);
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star text-yellow-400"></i>);
    }
    return stars;
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Store Owner Dashboard</h1>
      {data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold text-gray-900">Average Rating</h2>
              <div className="flex items-center mt-2">
                <div className="flex text-2xl">{renderStars(parseFloat(data.store.average_rating))}</div>
                <span className="ml-2 text-3xl font-bold text-yellow-600">{data.store.average_rating}</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold text-gray-900">Total Ratings</h2>
              <p className="text-3xl font-bold text-blue-600 mt-2">{data.store.total_ratings}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">{data.store.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">
                  <i className="fas fa-envelope mr-2 text-indigo-500"></i>
                  <span className="font-medium">Email:</span> {data.store.email}
                </p>
                <p className="text-sm text-gray-600">
                  <i className="fas fa-map-marker-alt mr-2 text-green-500"></i>
                  <span className="font-medium">Address:</span> {data.store.address}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Recent Ratings</h3>
            {data.ratings.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full table-auto">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.ratings.map((rating) => (
                      <tr key={rating.id}>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{rating.user_name}</td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{rating.user_email}</td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex">{renderStars(rating.rating)}</div>
                        </td>
                        <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                          {new Date(rating.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-600">No ratings yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default StoreDashboard;