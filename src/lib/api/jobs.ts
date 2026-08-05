import { Job, JobFilters, PaginatedResponse } from '@/types';
import apiClient, { unwrapApiResponse } from './client';

export const jobsApi = {
  getAll: async (filters: JobFilters = {}): Promise<PaginatedResponse<Job>> => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.location) params.set('location', filters.location);
    if (filters.type) params.set('type', filters.type);
    if (filters.salaryMin) params.set('salaryMin', String(filters.salaryMin));
    if (filters.salaryMax) params.set('salaryMax', String(filters.salaryMax));
    if (filters.experienceLevel) params.set('experienceLevel', filters.experienceLevel);
    if (filters.company) params.set('company', filters.company);
    params.set('page', String(filters.page ?? 1));
    params.set('limit', String(filters.limit ?? 12));

    const { data } = await apiClient.get(`/jobs?${params.toString()}`);
    return unwrapApiResponse<PaginatedResponse<Job>>(data);
  },

  getById: async (id: string): Promise<Job> => {
    const { data } = await apiClient.get(`/jobs/${id}`);
    return unwrapApiResponse<Job>(data);
  },

  getFeatured: async (): Promise<Job[]> => {
    const { data } = await apiClient.get('/jobs/featured');
    return unwrapApiResponse<Job[]>(data);
  },

  create: async (payload: Partial<Job>): Promise<Job> => {
    const { data } = await apiClient.post('/jobs', payload);
    return unwrapApiResponse<Job>(data);
  },

  update: async (id: string, payload: Partial<Job>): Promise<Job> => {
    const { data } = await apiClient.put(`/jobs/${id}`, payload);
    return unwrapApiResponse<Job>(data);
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/jobs/${id}`);
  },

  getMyPosted: async (): Promise<Job[]> => {
    const { data } = await apiClient.get('/jobs/my');
    return unwrapApiResponse<Job[]>(data);
  },
};
