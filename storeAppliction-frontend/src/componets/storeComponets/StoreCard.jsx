import React from 'react';
import { useNavigate } from 'react-router-dom';

const StoreCard = ({ store }) => {
  const navigate = useNavigate();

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
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200 cursor-pointer"
      onClick={() => navigate(`/store/${store.id}`)}
    >
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{store.name}</h3>
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex">{renderStars(store.average_rating)}</div>
          <span className="text-sm text-gray-600">({store.total_ratings})</span>
        </div>
        <div className="space-y-3 mb-4">
          <p className="text-sm text-gray-600">
            <i className="fas fa-envelope mr-2 text-indigo-500"></i>
            <span className="font-medium">Email:</span> {store.email}
          </p>
          <p className="text-sm text-gray-600">
            <i className="fas fa-map-marker-alt mr-2 text-green-500"></i>
            <span className="font-medium">Address:</span> {store.address}
          </p>
        </div>
        {store.user_rating !== null ? (
          <div className="bg-blue-50 p-3 rounded-md border-l-4 border-blue-400">
            <div className="flex items-center space-x-2 mb-1">
              <div className="flex">{renderStars(store.user_rating)}</div>
              <span className="text-sm font-medium text-blue-800">Your Rating</span>
            </div>
            <p className="text-xs text-blue-700">
              
              Rated on: {new Date(store.updated_at).toLocaleDateString()}
            </p>
          </div>
        ) : (
          <div className="bg-gray-50 p-3 rounded-md text-center">
            <i className="fas fa-star text-gray-400 text-lg mb-1"></i>
            <p className="text-sm text-gray-600">You haven’t rated this store yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreCard;


