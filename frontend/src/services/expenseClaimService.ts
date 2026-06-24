import apiClient from './apiClient';
import { ExpenseClaim } from '../types';

class ExpenseClaimService {
  async getAll(): Promise<ExpenseClaim[]> {
    const response = await apiClient.get('/expenses');
    return response.data;
  }

  async getById(id: string): Promise<ExpenseClaim> {
    const response = await apiClient.get(`/expenses/${id}`);
    return response.data;
  }

  async create(data: Omit<ExpenseClaim, 'id' | 'createdDate'>): Promise<ExpenseClaim> {
    const response = await apiClient.post('/expenses', data);
    return response.data;
  }

  async update(id: string, data: Partial<ExpenseClaim>): Promise<ExpenseClaim> {
    const response = await apiClient.put(`/expenses/${id}`, data);
    return response.data;
  }

  async withdraw(id: string): Promise<ExpenseClaim> {
    const response = await apiClient.post(`/expenses/${id}/withdraw`);
    return response.data;
  }
}

export default new ExpenseClaimService();
