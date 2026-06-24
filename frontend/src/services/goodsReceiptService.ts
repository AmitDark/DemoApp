import apiClient from './apiClient';
import { GoodsReceipt } from '../types';

class GoodsReceiptService {
  async getAll(): Promise<GoodsReceipt[]> {
    const response = await apiClient.get('/goods-receipts');
    return response.data;
  }

  async getById(id: string): Promise<GoodsReceipt> {
    const response = await apiClient.get(`/goods-receipts/${id}`);
    return response.data;
  }

  async create(data: Omit<GoodsReceipt, 'id'>): Promise<GoodsReceipt> {
    const response = await apiClient.post('/goods-receipts', data);
    return response.data;
  }

  async update(id: string, data: Partial<GoodsReceipt>): Promise<GoodsReceipt> {
    const response = await apiClient.put(`/goods-receipts/${id}`, data);
    return response.data;
  }

  async getByPONumber(poNumber: string): Promise<GoodsReceipt[]> {
    const response = await apiClient.get('/goods-receipts/po', { params: { poNumber } });
    return response.data;
  }
}

export default new GoodsReceiptService();
