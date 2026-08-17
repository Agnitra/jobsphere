// ─── User & Auth ────────────────────────────────────────────────────────────

export type UserRole = 'seeker' | 'recruiter' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

// ─── Job ─────────────────────────────────────────────────────────────────────

export type JobType = 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship' | 'remote';
export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'lead' | 'executive';
export type JobStatus = 'active' | 'paused' | 'closed' | 'draft';

export interface Company {
  id: string;
  name: string;
  slug?: string;
  logoUrl?: string;
  website?: string;
  industry: string;
  size: string;
  location: string;
  description?: string;
}

export interface CompanyWithOpenRoles extends Company {
  openRoles: number;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  company: Company;
  location: string;
  type: JobType;
  salaryMin?: number;
  salaryMax?: number;
  currency: string;
  experienceLevel: ExperienceLevel;
  skills: string[];
  status: JobStatus;
  isFeatured: boolean;
  applicantsCount: number;
  postedAt: string;
  deadline?: string;
  recruiter: string; // user id
  externalId?: string;
  source?: string;
  sourceUrl?: string;
}

export interface JobFilters {
  search?: string;
  location?: string;
  type?: JobType | '';
  salaryMin?: number;
  salaryMax?: number;
  experienceLevel?: ExperienceLevel | '';
  skills?: string[];
  company?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ─── Application ─────────────────────────────────────────────────────────────

export type ApplicationStatus = 'pending' | 'reviewing' | 'interview' | 'offered' | 'rejected' | 'withdrawn';

export interface Application {
  id: string;
  job: Job;
  applicant: User;
  coverLetter?: string;
  resumeUrl?: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
}

export interface ApplyJobPayload {
  jobId: string;
  coverLetter?: string;
  resumeUrl?: string;
}

// ─── Saved Jobs ───────────────────────────────────────────────────────────────

export interface SavedJob {
  id: string;
  job: Job;
  savedAt: string;
}

// ─── UI ──────────────────────────────────────────────────────────────────────

export interface SelectOption {
  label: string;
  value: string;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export interface ModalState {
  isOpen: boolean;
  type: string | null;
  data?: unknown;
}
