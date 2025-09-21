import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getStoreById } from '../../services/storesServices';
import StoreRating from '../../componets/storeComponets/StoreRating';


export function Store() {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const data = await getStoreById(id);
        setStore(data);
      } catch (err) {
        setError(err);
      }
    };

    if (id) {
      fetchStore();
    }
  }, [id]);

  if (error) {
    return <div className="text-center text-red-600">Error: {error}</div>;
  }

  if (!store) {
    return <div className="text-center">Store not found.</div>;
  }

  return (
    <>
  
    <div className="max-w-2xl mx-auto py-20 px-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{store.name}</h1>
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex">{renderStars(store.average_rating)}</div>
          <span className="text-sm text-gray-600">({store.total_ratings} ratings)</span>
        </div>
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            <i className="fas fa-envelope mr-2 text-indigo-500"></i>
            <span className="font-medium">Email:</span> {store.email}
          </p>
          <p className="text-sm text-gray-600">
            <i className="fas fa-map-marker-alt mr-2 text-green-500"></i>
            <span className="font-medium">Address:</span> {store.address}
          </p>
           <StoreRating />
        </div>
      </div>
    </div>
 
    </>
  );
}

export default Store;