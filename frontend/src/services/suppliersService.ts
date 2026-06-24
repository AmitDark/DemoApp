import apiClient from './apiClient';
import { Supplier } from '../types';

class SuppliersService {
  async getAll(): Promise<Supplier[]> {
    const response = await apiClient.get('/suppliers');
    return response.data;
  }

  async getById(id: string): Promise<Supplier> {
    const response = await apiClient.get(`/suppliers/${id}`);
    return response.data;
  }

  async search(query: string): Promise<Supplier[]> {
    const response = await apiClient.get('/suppliers/search', { params: { q: query } });
    return response.data;
  }

  async getComparison(supplierIds: string[]): Promise<Supplier[]> {
    const response = await apiClient.post('/suppliers/compare', { ids: supplierIds });
    return response.data;
  }
}

export default new SuppliersService();
