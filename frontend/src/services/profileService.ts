import apiClient from './apiClient';
import { User } from '../types';

class ProfileService {
  async getProfile(): Promise<User> {
    const response = await apiClient.get('/profile');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await apiClient.put('/profile', data);
    return response.data;
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    const response = await apiClient.post('/profile/change-password', {
      currentPassword,
      newPassword,
    });
    return response.data;
  }

  async updateNotificationPreferences(preferences: any): Promise<any> {
    const response = await apiClient.put('/profile/notification-preferences', preferences);
    return response.data;
  }
}

export default new ProfileService();
