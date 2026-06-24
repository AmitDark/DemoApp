import apiClient from './apiClient';
import { DashboardStats } from '../types';

class DashboardService {
  async getStats(): Promise<DashboardStats> {
    const response = await apiClient.get('/dashboard/stats');
    return response.data;
  }

  async getRecentActivity() {
    const response = await apiClient.get('/dashboard/recent-activity');
    return response.data;
  }
}

export default new DashboardService();
