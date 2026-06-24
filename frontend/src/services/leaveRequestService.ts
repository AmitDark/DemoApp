import apiClient from './apiClient';
import { LeaveRequest } from '../types';

class LeaveRequestService {
  async getAll(): Promise<LeaveRequest[]> {
    const response = await apiClient.get('/leave-requests');
    return response.data;
  }

  async getById(id: string): Promise<LeaveRequest> {
    const response = await apiClient.get(`/leave-requests/${id}`);
    return response.data;
  }

  async create(data: Omit<LeaveRequest, 'id' | 'createdDate'>): Promise<LeaveRequest> {
    const response = await apiClient.post('/leave-requests', data);
    return response.data;
  }

  async withdraw(id: string): Promise<LeaveRequest> {
    const response = await apiClient.post(`/leave-requests/${id}/withdraw`);
    return response.data;
  }

  async getLeaveBalance(): Promise<any> {
    const response = await apiClient.get('/leave-requests/balance');
    return response.data;
  }
}

export default new LeaveRequestService();
