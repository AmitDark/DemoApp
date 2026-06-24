import apiClient from './apiClient';
import { Invoice } from '../types';

class InvoiceService {
  async getAll(): Promise<Invoice[]> {
    const response = await apiClient.get('/invoices');
    return response.data;
  }

  async getById(id: string): Promise<Invoice> {
    const response = await apiClient.get(`/invoices/${id}`);
    return response.data;
  }

  async create(data: Omit<Invoice, 'id'>): Promise<Invoice> {
    const response = await apiClient.post('/invoices', data);
    return response.data;
  }

  async update(id: string, data: Partial<Invoice>): Promise<Invoice> {
    const response = await apiClient.put(`/invoices/${id}`, data);
    return response.data;
  }

  async approve(id: string): Promise<Invoice> {
    const response = await apiClient.post(`/invoices/${id}/approve`);
    return response.data;
  }

  async reject(id: string, reason?: string): Promise<Invoice> {
    const response = await apiClient.post(`/invoices/${id}/reject`, { reason });
    return response.data;
  }

  async markAsPaid(id: string): Promise<Invoice> {
    const response = await apiClient.post(`/invoices/${id}/mark-paid`);
    return response.data;
  }
}

export default new InvoiceService();
