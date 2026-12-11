import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { api } from '../services/api';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  token: string | null;
  loading: boolean;
  login: (email: string) => Promise<void>;
  register: (data: { name: string; email: string; role?: UserRole; company?: string; phone?: string }) => Promise<void>;
  demoLogin: (role: UserRole) => Promise<void>;
  logout: () => void;
  switchRole: (newRole: UserRole) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('tc_token'));
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize session
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (token) {
          const res = await fetch('/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            if (data.user) {
              setUser(data.user);
              setLoading(false);
              return;
            }
          }
        }
        // If no token or invalid, auto-login as demo customer for smooth prototype experience
        const demo = await api.demoLogin('customer');
        setUser(demo.user);
        setToken(demo.token);
        localStorage.setItem('tc_token', demo.token);
      } catch (err) {
        console.error('Failed to initialize session', err);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string) => {
    setLoading(true);
    try {
      const res = await api.login(email);
      setUser(res.user);
      setToken(res.token);
      localStorage.setItem('tc_token', res.token);
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: { name: string; email: string; role?: UserRole; company?: string; phone?: string }) => {
    setLoading(true);
    try {
      const res = await api.register(data);
      setUser(res.user);
      setToken(res.token);
      localStorage.setItem('tc_token', res.token);
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = async (targetRole: UserRole) => {
    setLoading(true);
    try {
      const res = await api.demoLogin(targetRole);
      setUser(res.user);
      setToken(res.token);
      localStorage.setItem('tc_token', res.token);
    } finally {
      setLoading(false);
    }
  };

  const switchRole = async (newRole: UserRole) => {
    await demoLogin(newRole);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('tc_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || 'customer',
        token,
        loading,
        login,
        register,
        demoLogin,
        logout,
        switchRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
