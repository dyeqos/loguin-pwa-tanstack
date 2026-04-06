import { api } from '../../../boot/axios';
import type { LoginRequest, LoginResponse } from '../types/LoginType';
import type { RegisterRequest, RegisterResponse } from '../types/RegisterType';

export const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>('/api/auth/login', payload);
  return response.data;
};

export const register = async (payload: RegisterRequest): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>('/api/auth/register', payload);
  return response.data;
};
