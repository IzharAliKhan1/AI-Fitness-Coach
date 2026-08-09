import { apiClient } from '@/lib/api-client';
import { API_ENDPOINTS } from '@/utils/constants';
import { ApiResponse, User } from '@/types';

export const authService = {
  async login(credentials: Record<string, string>): Promise<ApiResponse<{ user: User; token: string }>> {
    return apiClient(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  async getCurrentUser(): Promise<ApiResponse<User>> {
    return apiClient(API_ENDPOINTS.AUTH.ME, {
      method: 'GET',
    });
  },
};
