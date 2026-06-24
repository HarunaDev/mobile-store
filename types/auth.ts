export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  userName: string;
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthData {
  userId: string;
  tokens: AuthTokens;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: AuthData;
}

export interface ApiErrorResponse {
  success: boolean;
  errorCode: string;
  message: string;
}
