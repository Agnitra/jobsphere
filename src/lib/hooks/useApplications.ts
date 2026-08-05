'use client';

import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { applicationsApi, savedJobsApi } from '@/lib/api/applications';
import { useSavedJobsStore, useToastStore } from '@/store/ui.store';
import { ApplyJobPayload, SavedJob } from '@/types';

export const applicationKeys = {
  all: ['applications'] as const,
  my: () => [...applicationKeys.all, 'my'] as const,
  recruiter: () => [...applicationKeys.all, 'recruiter'] as const,
  jobApplications: (jobId: string) => [...applicationKeys.all, 'job', jobId] as const,
};

export const savedJobKeys = {
  all: ['saved-jobs'] as const,
};

// ── Application hooks ─────────────────────────────────────────────────────────

export function useMyApplications() {
  return useQuery({
    queryKey: applicationKeys.my(),
    queryFn: applicationsApi.getMyApplications,
    staleTime: 1000 * 60,
  });
}

export function useJobApplications(jobId: string) {
  return useQuery({
    queryKey: applicationKeys.jobApplications(jobId),
    queryFn: () => applicationsApi.getJobApplications(jobId),
    enabled: Boolean(jobId),
    staleTime: 1000 * 30,
  });
}

export function useRecruiterApplications() {
  return useQuery({
    queryKey: applicationKeys.recruiter(),
    queryFn: applicationsApi.getRecruiterApplications,
    staleTime: 1000 * 30,
  });
}

export function useApplyToJob() {
  const queryClient = useQueryClient();
  const { addToast } = useToastStore();

  return useMutation({
    mutationFn: (payload: ApplyJobPayload) => applicationsApi.apply(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: applicationKeys.my() });
      addToast({ type: 'success', message: 'Application submitted successfully!' });
    },
    onError: () => {
      addToast({ type: 'error', message: 'Failed to submit application.' });
    },
  });
}

export function useWithdrawApplication() {
  const queryClient = useQueryClient();
  const { addToast } = useToastStore();

  return useMutation({
    mutationFn: (id: string) => applicationsApi.withdraw(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: applicationKeys.my() });
      addToast({ type: 'info', message: 'Application withdrawn.' });
    },
  });
}

// ── Saved jobs hooks ──────────────────────────────────────────────────────────

export function useSavedJobs() {
  const { initSaved } = useSavedJobsStore();
  const query = useQuery<SavedJob[]>({
    queryKey: savedJobKeys.all,
    queryFn: savedJobsApi.getSaved,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    if (query.data) {
      initSaved(query.data.map((savedJob) => savedJob.job.id));
    }
  }, [initSaved, query.data]);

  return query;
}

export function useToggleSaveJob() {
  const queryClient = useQueryClient();
  const { toggleSaved, isSaved } = useSavedJobsStore();
  const { addToast } = useToastStore();

  return useMutation({
    mutationFn: async (jobId: string) => {
      if (isSaved(jobId)) {
        await savedJobsApi.unsave(jobId);
        return { jobId, saved: false };
      } else {
        await savedJobsApi.save(jobId);
        return { jobId, saved: true };
      }
    },
    onMutate: (jobId) => {
      toggleSaved(jobId);
    },
    onSuccess: ({ saved }) => {
      queryClient.invalidateQueries({ queryKey: savedJobKeys.all });
      addToast({
        type: 'success',
        message: saved ? 'Job saved!' : 'Job removed from saved.',
      });
    },
    onError: (_err, jobId) => {
      // Rollback optimistic update
      toggleSaved(jobId);
      addToast({ type: 'error', message: 'Failed to update saved jobs.' });
    },
  });
}
