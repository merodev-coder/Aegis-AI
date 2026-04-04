import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, AuthResponse, SignInFormData } from '@/types';

// Mock user data
const MOCK_USER: User = {
  id: 'admin-001',
  username: 'admin',
  role: 'admin',
  name: 'Aegis Admin'
};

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
  const [token, setToken] = useState<string | null>('mock-jwt-token');

  const isAuthenticated = !!user && !!token;

  // Mock login function
  const login = useCallback(async (username: string, password: string): Promise<AuthResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (username === 'admin' && password === '00000000') {
      setUser(MOCK_USER);
      setToken('mock-jwt-token');
      localStorage.setItem('aegis-token', 'mock-jwt-token');
      
      return {
        success: true,
        user: MOCK_USER,
        token: 'mock-jwt-token',
        message: 'Login successful'
      };
    } else {
      return {
        success: false,
        error: 'Invalid login credentials',
        message: 'Invalid username or password'
      };
    }
  }, []);

  // Mock signin function
  const signin = useCallback(async (_data: SignInFormData): Promise<AuthResponse> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: false,
      error: 'Registration disabled in demo mode',
      message: 'Please use the quick access admin login'
    };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('aegis-token');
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
