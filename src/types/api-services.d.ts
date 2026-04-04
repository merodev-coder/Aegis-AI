declare module '@/services/api' {
  interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
  }

  class ApiService {
    static login(credentials: { email: string; password: string }): Promise<ApiResponse>;
    static signup(userData: { fullName: string; email: string; password: string }): Promise<ApiResponse>;
    static verifyToken(token: string): Promise<ApiResponse>;
    static logout(): void;
    static auditCode(code: string, language?: string): Promise<ApiResponse>;
    static auditLogs(logs: string): Promise<ApiResponse>;
    static getSummary(): Promise<ApiResponse>;
    static getAuditHistory(options?: any): Promise<ApiResponse>;
    static getOllamaStatus(): Promise<ApiResponse>;
    static request(endpoint: string, options?: RequestInit): Promise<ApiResponse>;
  }

  export default ApiService;
}
