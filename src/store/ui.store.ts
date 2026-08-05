'use client';

import { create } from 'zustand';
import { JobFilters } from '@/types';
import { ToastNotification, ModalState } from '@/types';

function createToastId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `toast-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

// ── Job Filters Store ─────────────────────────────────────────────────────────

interface JobFiltersStore {
  filters: JobFilters;
  setFilter: <K extends keyof JobFilters>(key: K, value: JobFilters[K]) => void;
  setFilters: (filters: Partial<JobFilters>) => void;
  resetFilters: () => void;
}

const DEFAULT_FILTERS: JobFilters = {
  search: '',
  location: '',
  type: '',
  salaryMin: undefined,
  salaryMax: undefined,
  experienceLevel: '',
  skills: [],
  company: '',
  page: 1,
  limit: 12,
};

export const useJobFiltersStore = create<JobFiltersStore>((set) => ({
  filters: DEFAULT_FILTERS,

  setFilter: (key, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
        page: key === 'page' ? (value as number | undefined) : 1,
      },
    })),

  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters, page: 1 },
    })),

  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
}));

// ── Toast Store ───────────────────────────────────────────────────────────────

interface ToastStore {
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],

  addToast: (toast) => {
    const id = createToastId();
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, toast.duration ?? 4000);
  },

  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  clearToasts: () => set({ toasts: [] }),
}));

// ── Modal Store ───────────────────────────────────────────────────────────────

interface ModalStore extends ModalState {
  openModal: (type: string, data?: unknown) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  isOpen: false,
  type: null,
  data: undefined,

  openModal: (type, data) => set({ isOpen: true, type, data }),
  closeModal: () => set({ isOpen: false, type: null, data: undefined }),
}));

// ── Saved Jobs Store ──────────────────────────────────────────────────────────

interface SavedJobsStore {
  savedJobIds: Set<string>;
  toggleSaved: (jobId: string) => void;
  isSaved: (jobId: string) => boolean;
  initSaved: (jobIds: string[]) => void;
}

export const useSavedJobsStore = create<SavedJobsStore>((set, get) => ({
  savedJobIds: new Set<string>(),

  toggleSaved: (jobId) =>
    set((state) => {
      const next = new Set(state.savedJobIds);
      if (next.has(jobId)) next.delete(jobId);
      else next.add(jobId);
      return { savedJobIds: next };
    }),

  isSaved: (jobId) => get().savedJobIds.has(jobId),

  initSaved: (jobIds) => set({ savedJobIds: new Set(jobIds) }),
}));
