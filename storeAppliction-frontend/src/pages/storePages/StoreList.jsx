import React, { useEffect, useState } from "react";
import { getStores } from "../../services/storesServices";
import StoreCard from "../../componets/storeComponets/StoreCard";
import SearchForm from "../../componets/storeComponets/SearchForm";

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [error, setError] = useState(null);
  const [searchName, setSearchName] = useState('');
  const [searchAddress, setSearchAddress] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('ASC');

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const data = await getStores({
          name: searchName,
          address: searchAddress,
          sortBy,
          sortOrder,
        });
        setStores(data);
      } catch (err) {
        setError(err);
      }
    };
    fetchStores();
  }, [searchName, searchAddress, sortBy, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
    

      <SearchForm
        searchName={searchName}
        setSearchName={setSearchName}
        searchAddress={searchAddress}
        setSearchAddress={setSearchAddress}
        sortBy={sortBy}
        setSortBy={setSortBy}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
    
      {error && <div className="text-center mb-4"><p className="text-red-600 text-lg">{error}</p></div>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map(store => (
          <StoreCard key={store.id} store={store} />
        ))}
      </div>
      {stores.length === 0 && !error && (
        <div className="text-center mt-12">
          <p className="text-gray-500 text-lg">No stores found.</p>
        </div>
      )}
    </div>
  );
};

export default StoreList;