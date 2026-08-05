'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { jobsApi } from '@/lib/api/jobs';
import { JobFilters } from '@/types';
import { useToastStore } from '@/store/ui.store';

// Query Keys
export const jobKeys = {
  all: ['jobs'] as const,
  lists: () => [...jobKeys.all, 'list'] as const,
  list: (filters: JobFilters) => [...jobKeys.lists(), filters] as const,
  details: () => [...jobKeys.all, 'detail'] as const,
  detail: (id: string) => [...jobKeys.details(), id] as const,
  featured: () => [...jobKeys.all, 'featured'] as const,
  myPosted: () => [...jobKeys.all, 'my-posted'] as const,
};

// ── Hooks ─────────────────────────────────────────────────────────────────────

export function useJobs(filters: JobFilters = {}) {
  return useQuery({
    queryKey: jobKeys.list(filters),
    queryFn: () => jobsApi.getAll(filters),
    staleTime: 1000 * 60 * 2,
  });
}

export function useJob(id: string) {
  return useQuery({
    queryKey: jobKeys.detail(id),
    queryFn: () => jobsApi.getById(id),
    staleTime: 1000 * 60 * 5,
  });
}

export function useFeaturedJobs() {
  return useQuery({
    queryKey: jobKeys.featured(),
    queryFn: jobsApi.getFeatured,
    staleTime: 1000 * 60 * 5,
  });
}

export function useMyPostedJobs() {
  return useQuery({
    queryKey: jobKeys.myPosted(),
    queryFn: jobsApi.getMyPosted,
    staleTime: 1000 * 60 * 2,
  });
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  const { addToast } = useToastStore();

  return useMutation({
    mutationFn: jobsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
      addToast({ type: 'success', message: 'Job posted successfully!' });
    },
    onError: () => {
      addToast({ type: 'error', message: 'Failed to post job. Please try again.' });
    },
  });
}

export function useDeleteJob() {
  const queryClient = useQueryClient();
  const { addToast } = useToastStore();

  return useMutation({
    mutationFn: jobsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
      addToast({ type: 'success', message: 'Job deleted successfully.' });
    },
    onError: () => {
      addToast({ type: 'error', message: 'Failed to delete job.' });
    },
  });
}
