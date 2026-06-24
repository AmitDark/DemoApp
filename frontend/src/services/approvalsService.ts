import apiClient from './apiClient';
import { Approval, ApprovalComment } from '../types';

class ApprovalsService {
  async getAll(): Promise<Approval[]> {
    const response = await apiClient.get('/approvals');
    return response.data;
  }

  async getById(id: string): Promise<Approval> {
    const response = await apiClient.get(`/approvals/${id}`);
    return response.data;
  }

  async approve(id: string, comment?: string): Promise<Approval> {
    const response = await apiClient.post(`/approvals/${id}/approve`, { comment });
    return response.data;
  }

  async reject(id: string, comment?: string): Promise<Approval> {
    const response = await apiClient.post(`/approvals/${id}/reject`, { comment });
    return response.data;
  }

  async addComment(id: string, comment: string): Promise<ApprovalComment> {
    const response = await apiClient.post(`/approvals/${id}/comments`, { comment });
    return response.data;
  }
}

export default new ApprovalsService();
