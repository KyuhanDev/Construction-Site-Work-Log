import axios from 'axios';
import { WorkLog, WorkType, WorkLogFilters, WorkLogFormData, ApiResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Work Logs API
export const workLogApi = {
  getAll: async (filters?: WorkLogFilters): Promise<WorkLog[]> => {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.workType) params.append('workType', filters.workType);
    if (filters?.workerName) params.append('workerName', filters.workerName);

    const response = await api.get<ApiResponse<WorkLog[]>>('/work-logs', { params });
    return response.data.data;
  },

  getById: async (id: number): Promise<WorkLog> => {
    const response = await api.get<ApiResponse<WorkLog>>(`/work-logs/${id}`);
    return response.data.data;
  },

  create: async (data: WorkLogFormData): Promise<WorkLog> => {
    const response = await api.post<ApiResponse<WorkLog>>('/work-logs', data);
    return response.data.data;
  },

  update: async (id: number, data: WorkLogFormData): Promise<WorkLog> => {
    const response = await api.put<ApiResponse<WorkLog>>(`/work-logs/${id}`, data);
    return response.data.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/work-logs/${id}`);
  },
};

// Work Types API
export const workTypeApi = {
  getAll: async (): Promise<WorkType[]> => {
    const response = await api.get<ApiResponse<WorkType[]>>('/work-types');
    return response.data.data;
  },

  create: async (data: Omit<WorkType, 'id'>): Promise<WorkType> => {
    const response = await api.post<ApiResponse<WorkType>>('/work-types', data);
    return response.data.data;
  },
};

// Health check
export const healthApi = {
  check: async (): Promise<boolean> => {
    try {
      await api.get('/health');
      return true;
    } catch {
      return false;
    }
  },
};

export default api;