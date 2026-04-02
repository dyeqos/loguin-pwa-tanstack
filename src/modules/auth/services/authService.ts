import type { LoginRequest, LoginResponse } from '../types/LoginType';
import { api } from '../../../boot/axios';

export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/api/auth/login', payload);
  return response.data;
}
