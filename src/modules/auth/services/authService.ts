import type { LoginRequest, LoginResponse } from '../types/LoginType';
import { api } from '../../../boot/axios';

export const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>('/api/auth/login', payload);
  return response.data;
};
