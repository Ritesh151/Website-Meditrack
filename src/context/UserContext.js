import React, { createContext, useContext, useState, useCallback } from 'react';
import userService from '../../api/services/userService';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [admins, setAdmins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAdmins = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await userService.fetchAdmins();
      setAdmins(data);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const assignAdmin = useCallback(async ({ name, email, password, hospitalId }) => {
    setIsLoading(true);
    setError(null);
    try {
      await userService.assignAdmin({ name, email, password, hospitalId });
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = {
    admins,
    isLoading,
    error,
    fetchAdmins,
    assignAdmin,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};

export default UserContext;