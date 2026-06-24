import apiClient from './apiClient';
import { Notification } from '../types';

class NotificationService {
  async getAll(): Promise<Notification[]> {
    const response = await apiClient.get('/notifications');
    return response.data;
  }

  async getUnread(): Promise<Notification[]> {
    const response = await apiClient.get('/notifications/unread');
    return response.data;
  }

  async markAsRead(id: string): Promise<Notification> {
    const response = await apiClient.post(`/notifications/${id}/read`);
    return response.data;
  }

  async markAllAsRead(): Promise<{ message: string }> {
    const response = await apiClient.post('/notifications/mark-all-read');
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/notifications/${id}`);
  }
}

export default new NotificationService();
