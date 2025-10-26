export interface UserInfo {
  id: string;
  email: string;
  name: string;
  picture: string;
}

export interface UserRequest {
  count: number;
  timestamp: number;
}

export interface TokenPayload extends UserInfo {
  iat?: number;
  exp?: number;
}

export interface AuthResponse {
  token: string;
}

export interface ErrorResponse {
  error: string;
}

export interface VerifyResponse {
  valid: boolean;
  user: TokenPayload;
}

export interface LogoutResponse {
  message: string;
} 