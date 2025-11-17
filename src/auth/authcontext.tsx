import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { IUser } from "../model/user.model";

interface IAuthContextType {
  isAuthenticated: boolean;
  login: (userData: IUser, token?: string) => void;
  logout: () => void;
  getCurrentUser: () => IUser | null;
}

const AuthContext = createContext<IAuthContextType | null>(null);

interface IAuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const storedAuth = localStorage.getItem("isAuthenticated");
    return storedAuth === "true";
  });

  useEffect(() => {
    localStorage.setItem("isAuthenticated", String(isAuthenticated));
  }, [isAuthenticated]);

  const login = useCallback((userData: IUser, token?: string) => {
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userData", JSON.stringify(userData));

    if (token) {
      localStorage.setItem("authToken", token);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userData");
    setIsAuthenticated(false);
  }, []);

  const getCurrentUser = useCallback(() => {
    const data = localStorage.getItem("userData");
    return data ? JSON.parse(data) : null;
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, login, logout, getCurrentUser }),
    [isAuthenticated, login, logout, getCurrentUser] // now safe
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): IAuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};
