import React, { createContext, useContext, useState, useCallback } from 'react';

const HospitalContext = createContext(null);

export const HospitalProvider = ({ children }) => {
  const [hospitals, setHospitals] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const filteredHospitals = searchQuery
    ? hospitals.filter(h => 
        h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : hospitals;

  const loadHospitals = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Mock data - in production, fetch from API
      setHospitals([]);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getHospitalById = useCallback((id) => {
    try {
      return hospitals.find(h => h._id === id || h.id === id);
    } catch (e) {
      return null;
    }
  }, [hospitals]);

  const value = {
    hospitals: filteredHospitals,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    loadHospitals,
    getHospitalById,
  };

  return (
    <HospitalContext.Provider value={value}>
      {children}
    </HospitalContext.Provider>
  );
};

export const useHospitals = () => {
  const context = useContext(HospitalContext);
  if (!context) {
    throw new Error('useHospitals must be used within a HospitalProvider');
  }
  return context;
};

export default HospitalContext;