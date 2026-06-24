import apiClient from './apiClient';
import { PurchaseOrder } from '../types';

class PurchaseOrderService {
  async getAll(): Promise<PurchaseOrder[]> {
    const response = await apiClient.get('/purchase-orders');
    return response.data;
  }

  async getById(id: string): Promise<PurchaseOrder> {
    const response = await apiClient.get(`/purchase-orders/${id}`);
    return response.data;
  }

  async create(data: Omit<PurchaseOrder, 'id' | 'createdDate'>): Promise<PurchaseOrder> {
    const response = await apiClient.post('/purchase-orders', data);
    return response.data;
  }

  async update(id: string, data: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
    const response = await apiClient.put(`/purchase-orders/${id}`, data);
    return response.data;
  }

  async approve(id: string): Promise<PurchaseOrder> {
    const response = await apiClient.post(`/purchase-orders/${id}/approve`);
    return response.data;
  }

  async send(id: string): Promise<PurchaseOrder> {
    const response = await apiClient.post(`/purchase-orders/${id}/send`);
    return response.data;
  }
}

export default new PurchaseOrderService();
