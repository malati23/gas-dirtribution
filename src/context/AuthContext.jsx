import React, { createContext, useContext, useState } from 'react';
import { erpService } from '../services/erpService';
import { ROLE_HOME_ROUTES } from '../services/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('gasflow_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const login = async (email, password) => {
    const loggedInUser = await erpService.login(email, password);
    setUser(loggedInUser);
    localStorage.setItem('gasflow_user', JSON.stringify(loggedInUser));
    localStorage.setItem('gasflow_token', `demo-jwt-${loggedInUser.id}`);
    return {
      user: loggedInUser,
      redirectTo: ROLE_HOME_ROUTES[loggedInUser.role] || '/',
    };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('gasflow_user');
    localStorage.removeItem('gasflow_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
};
