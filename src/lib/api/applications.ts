import { Application, ApplyJobPayload, SavedJob } from '@/types';
import apiClient, { unwrapApiResponse } from './client';

export const applicationsApi = {
  apply: async (payload: ApplyJobPayload): Promise<Application> => {
    const { data } = await apiClient.post('/applications', payload);
    return unwrapApiResponse<Application>(data);
  },

  getMyApplications: async (): Promise<Application[]> => {
    const { data } = await apiClient.get('/applications/my');
    return unwrapApiResponse<Application[]>(data);
  },

  getJobApplications: async (jobId: string): Promise<Application[]> => {
    const { data } = await apiClient.get(`/applications/job/${jobId}`);
    return unwrapApiResponse<Application[]>(data);
  },

  getRecruiterApplications: async (): Promise<Application[]> => {
    const { data } = await apiClient.get('/applications/recruiter');
    return unwrapApiResponse<Application[]>(data);
  },

  updateStatus: async (id: string, status: string): Promise<Application> => {
    const { data } = await apiClient.patch(`/applications/${id}/status`, { status });
    return unwrapApiResponse<Application>(data);
  },

  withdraw: async (id: string): Promise<void> => {
    await apiClient.delete(`/applications/${id}`);
  },
};

export const savedJobsApi = {
  getSaved: async (): Promise<SavedJob[]> => {
    const { data } = await apiClient.get('/saved-jobs');
    return unwrapApiResponse<SavedJob[]>(data);
  },

  save: async (jobId: string): Promise<SavedJob> => {
    const { data } = await apiClient.post('/saved-jobs', { jobId });
    return unwrapApiResponse<SavedJob>(data);
  },

  unsave: async (jobId: string): Promise<void> => {
    await apiClient.delete(`/saved-jobs/${jobId}`);
  },
};
