import React, { createContext, useContext, useState, useMemo } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState({
    name: 'Admin User',
    role: 'Agency Manager',
    avatar: null,
  });

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const value = useMemo(() => ({
    sidebarOpen,
    toggleSidebar,
    user,
    setUser
  }), [sidebarOpen, user]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
