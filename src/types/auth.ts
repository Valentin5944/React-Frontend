export type AuthMode = 'login' | 'register';

export interface AuthFormData {
  email: string;
  password: string;
}

export interface UserResponse {
  id: number;
  email: string;
}

export interface LoginResponse {
  message: string;
  user: UserResponse;
}