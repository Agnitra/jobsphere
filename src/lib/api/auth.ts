import { AuthResponse, LoginCredentials, RegisterCredentials } from '@/types';
import apiClient, { unwrapApiResponse } from './client';
import { createClient } from '@/utils/supabase/client';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/auth/login', credentials);
    const result = unwrapApiResponse<AuthResponse>(data);

    if (result?.token && typeof window !== 'undefined') {
      try {
        const supabase = createClient();
        await supabase.auth.setSession({
          access_token: result.token,
          refresh_token: result.refreshToken || '',
        });
      } catch {}
    }

    return result;
  },

  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post('/auth/register', credentials);
    const result = unwrapApiResponse<AuthResponse>(data);

    if (result?.token && typeof window !== 'undefined') {
      try {
        const supabase = createClient();
        await supabase.auth.setSession({
          access_token: result.token,
          refresh_token: result.refreshToken || '',
        });
      } catch {}
    }

    return result;
  },

  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      if (typeof window !== 'undefined') {
        try {
          const supabase = createClient();
          await supabase.auth.signOut();
        } catch {}
      }
    }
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

