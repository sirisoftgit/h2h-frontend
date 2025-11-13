import React, { createContext, useContext, useState, ReactNode, useEffect, useMemo } from 'react';
import { IUser } from '../model/user.model';

interface IAuthContextType {
  isAuthenticated: boolean;
  login: (userData: IUser) => void;
  logout: () => void;
  getCurrentUser: () => IUser | null;
}

const AuthContext = createContext<IAuthContextType | null>(null);

interface IAuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    return storedAuth === 'true';
  });

  useEffect(() => {
    localStorage.setItem('isAuthenticated', String(isAuthenticated));
  }, [isAuthenticated]);


  const login = (userData: any) => {
    console.log(userData)
    setIsAuthenticated(true)
    localStorage.setItem('isAuthenticated', String(isAuthenticated));
    localStorage.setItem('userData', JSON.stringify(userData));
  };

  const logout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userData');
    setIsAuthenticated(false)
  };

  const getCurrentUser = () => {
    const data = localStorage.getItem('userData');
    return data ? JSON.parse(data) : null;
  };

  const value = useMemo(
    () => ({ isAuthenticated, login, logout, getCurrentUser }),
    [isAuthenticated]
  );

  return (<AuthContext.Provider value={value}>
    {children}
  </AuthContext.Provider>)
};

export const useAuth = (): IAuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};