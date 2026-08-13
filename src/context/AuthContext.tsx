import React, { createContext, useContext, useState, useEffect } from 'react';
import { checkAdminAuth, loginAdmin, logoutAdmin, setAuthToken, removeAuthToken } from '../lib/api';

interface AuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  isLoading: boolean;
  login: (u: string, p: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function verify() {
      try {
        const res = await checkAdminAuth();
        if (res.authenticated) {
          setIsAuthenticated(true);
          setUsername(res.username || 'Admin');
        } else {
          setIsAuthenticated(false);
          setUsername(null);
        }
      } catch {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    }
    verify();
  }, []);

  const login = async (u: string, p: string) => {
    const res = await loginAdmin(u, p);
    if (res.token) {
      setAuthToken(res.token);
      setIsAuthenticated(true);
      setUsername(res.username || u);
    }
  };

  const logout = async () => {
    await logoutAdmin();
    removeAuthToken();
    setIsAuthenticated(false);
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
