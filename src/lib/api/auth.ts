import { AuthResponse, LoginCredentials, RegisterCredentials } from '@/types';
import apiClient, { unwrapApiResponse } from './client';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/auth/login', credentials);
    return unwrapApiResponse<AuthResponse>(data);
  },

  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/auth/register', credentials);
    return unwrapApiResponse<AuthResponse>(data);
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },

  me: async () => {
    const { data } = await apiClient.get('/auth/me');
    return unwrapApiResponse(data);
  },

  refreshToken: async (): Promise<{ token: string }> => {
    const { data } = await apiClient.post('/auth/refresh');
    return unwrapApiResponse<{ token: string }>(data);
  },
};
