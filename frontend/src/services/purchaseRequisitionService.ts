import apiClient from './apiClient';
import { PurchaseRequisition } from '../types';

class PurchaseRequisitionService {
  async getAll(): Promise<PurchaseRequisition[]> {
    const response = await apiClient.get('/purchase-requisitions');
    return response.data;
  }

  async getById(id: string): Promise<PurchaseRequisition> {
    const response = await apiClient.get(`/purchase-requisitions/${id}`);
    return response.data;
  }

  async create(data: Omit<PurchaseRequisition, 'id' | 'createdDate' | 'updatedDate'>): Promise<PurchaseRequisition> {
    const response = await apiClient.post('/purchase-requisitions', data);
    return response.data;
  }

  async update(id: string, data: Partial<PurchaseRequisition>): Promise<PurchaseRequisition> {
    const response = await apiClient.put(`/purchase-requisitions/${id}`, data);
    return response.data;
  }

  async submit(id: string): Promise<PurchaseRequisition> {
    const response = await apiClient.post(`/purchase-requisitions/${id}/submit`);
    return response.data;
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/purchase-requisitions/${id}`);
  }
}

export default new PurchaseRequisitionService();
