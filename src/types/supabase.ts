export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type UserRole = 'admin' | 'moderator' | 'recruiter' | 'candidate';
export type JobStatus = 'draft' | 'active' | 'paused' | 'closed' | 'archived';
export type EmploymentType = 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship' | 'remote';
export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'lead' | 'executive';
export type ApplicationStatus = 'pending' | 'reviewing' | 'interview' | 'offered' | 'rejected' | 'withdrawn';

export interface BaseRow {
  id: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface UserRow extends BaseRow {
  email: string;
  role: UserRole;
  display_name: string;
  avatar_url: string | null;
  email_verified_at: string | null;
  last_login_at: string | null;
  version: number;
}

export interface CompanyRow extends BaseRow {
  name: string;
  slug: string;
  logo_url: string | null;
  website_url: string | null;
  industry: string | null;
  size_range: string | null;
  location: string | null;
  description: string | null;
  owner_user_id: string | null;
  verified_at: string | null;
}

export interface JobRow extends BaseRow {
  company_id: string;
  recruiter_id: string;
  title: string;
  slug: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  location: string;
  employment_type: EmploymentType;
  experience_level: ExperienceLevel;
  salary_min: number | null;
  salary_max: number | null;
  currency: string;
  is_remote: boolean;
  status: JobStatus;
  is_featured: boolean;
  applicant_count: number;
  deadline_at: string | null;
  published_at: string | null;
  version: number;
}

export interface ApplicationRow extends BaseRow {
  job_id: string;
  candidate_id: string;
  cover_letter: string | null;
  resume_file_id: string | null;
  status: ApplicationStatus;
  status_reason: string | null;
  applied_at: string;
  version: number;
}

export interface Database {
  public: {
    Tables: {
      users: { Row: UserRow; Insert: Partial<UserRow> & Pick<UserRow, 'id' | 'email' | 'display_name'>; Update: Partial<UserRow> };
      companies: { Row: CompanyRow; Insert: Partial<CompanyRow> & Pick<CompanyRow, 'name' | 'slug'>; Update: Partial<CompanyRow> };
      jobs: { Row: JobRow; Insert: Partial<JobRow> & Pick<JobRow, 'company_id' | 'recruiter_id' | 'title' | 'slug' | 'description' | 'location' | 'employment_type' | 'experience_level'>; Update: Partial<JobRow> };
      applications: { Row: ApplicationRow; Insert: Partial<ApplicationRow> & Pick<ApplicationRow, 'job_id' | 'candidate_id'>; Update: Partial<ApplicationRow> };
    };
    Views: {
      active_jobs_view: { Row: Json };
      recruiter_dashboard_stats_view: { Row: Json };
    };
    Functions: {
      search_jobs: {
        Args: {
          query?: string | null;
          location_filter?: string | null;
          employment_filter?: EmploymentType | null;
          min_salary?: number | null;
          max_salary?: number | null;
          remote_filter?: boolean | null;
          page_size?: number | null;
          page_cursor?: string | null;
        };
        Returns: Json[];
      };
    };
    Enums: {
      user_role: UserRole;
      job_status: JobStatus;
      employment_type: EmploymentType;
      experience_level: ExperienceLevel;
      application_status: ApplicationStatus;
    };
  };
}
