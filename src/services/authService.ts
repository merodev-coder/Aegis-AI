import type { LoginFormData, SignInFormData, AuthResponse } from '@/types';
// @ts-ignore
import apiService from './api';

export class AuthService {
  static async login(credentials: LoginFormData): Promise<AuthResponse> {
    try {
      const response = await apiService.login({
        email: credentials.username,
        password: credentials.password
      });
      
      return {
        success: response.success,
        user: response.success ? response.data.user : undefined,
        token: response.success ? response.data.token : undefined,
        message: response.message,
        error: response.success ? undefined : response.message
      };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error occurred',
        message: 'Failed to connect to server'
      };
    }
  }

  static async signin(userData: SignInFormData): Promise<AuthResponse> {
    try {
      const response = await apiService.signup({
        fullName: userData.fullName || '',
        email: userData.email,
        password: userData.password
      });
      
      return {
        success: response.success,
        user: response.success ? response.data.user : undefined,
        token: response.success ? response.data.token : undefined,
        message: response.message,
        error: response.success ? undefined : response.message
      };
    } catch (error) {
      console.error('Sign-in error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error occurred',
        message: 'Failed to connect to server'
      };
    }
  }

  static async verifyToken(token: string): Promise<AuthResponse> {
    try {
      const response = await apiService.verifyToken(token);
      
      return {
        success: response.success,
        user: response.success ? response.data.user : undefined,
        token: response.success ? token : undefined,
        message: response.message,
        error: response.success ? undefined : response.message
      };
    } catch (error) {
      console.error('Token verification error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Token verification failed',
        message: 'Failed to verify authentication token'
      };
    }
  }

  static logout(): void {
    localStorage.removeItem('aegis-token');
  }

  static getCurrentToken(): string | null {
    return localStorage.getItem('aegis-token');
  }

  static isAuthenticated(): boolean {
    return !!this.getCurrentToken();
  }
}
