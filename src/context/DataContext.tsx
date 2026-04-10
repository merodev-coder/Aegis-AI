import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, AuthResponse, SignInFormData } from '@/types';
import { AuthService } from '@/services/authService';

interface DataContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<AuthResponse>;
  signin: (data: SignInFormData) => Promise<AuthResponse>;
  logout: () => void;
  isAuthenticated: boolean;
  token: string | null;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(AuthService.getCurrentToken());

  const isAuthenticated = !!user && !!token;

  // We optionally verify token on mount to restore user session, etc.
  useEffect(() => {
    const initAuth = async () => {
      const currentToken = AuthService.getCurrentToken();
      if (currentToken) {
        const response = await AuthService.verifyToken(currentToken);
        if (response.success && response.user) {
          setUser(response.user);
          setToken(currentToken);
        } else {
          AuthService.logout();
          setToken(null);
          setUser(null);
        }
      }
    };
    initAuth();
  }, []);

  const login = useCallback(async (username: string, password: string): Promise<AuthResponse> => {
    try {
      const response = await AuthService.login({ username, password });
      if (response.success && response.user && response.token) {
        setUser(response.user);
        setToken(response.token);
        localStorage.setItem('aegis-token', response.token);
      }
      return response;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Invalid login credentials',
        message: 'Invalid username or password'
      };
    }
  }, []);

  const signin = useCallback(async (data: SignInFormData): Promise<AuthResponse> => {
    try {
      const response = await AuthService.signin(data);
      if (response.success && response.user && response.token) {
        setUser(response.user);
        setToken(response.token);
        localStorage.setItem('aegis-token', response.token);
      }
      return response;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Registration failed',
        message: 'Failed to create account'
      };
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    AuthService.logout();
  }, []);

  return (
    <DataContext.Provider
      value={{
        user,
        login,
        signin,
        logout,
        isAuthenticated,
        token,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
