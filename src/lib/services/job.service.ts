import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { Job, JobFilters, PaginatedResponse } from '@/types';
import { fetchAdzunaJobs, normalizeAdzunaJob, AdzunaRawJob } from './adzuna.service';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://yyafkvhkrrewyubsyulp.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_3tSR66ddwA_wWzCE_P1fQw_kS5GqOb8';

export const supabase = createSupabaseClient(supabaseUrl, supabaseKey);

export async function getJobs(filters: JobFilters = {}): Promise<PaginatedResponse<Job>> {
  const page = Number(filters.page ?? 1);
  const limit = Number(filters.limit ?? 12);
  const skip = (page - 1) * limit;

  try {
    let query = supabase
      .from('jobs')
      .select('*, company:companies(*)', { count: 'exact' })
      .eq('status', 'active');

    if (filters.search) {
      const s = String(filters.search);
      query = query.or(`title.ilike.%${s}%,description.ilike.%${s}%`);
    }
    if (filters.location) {
      query = query.ilike('location', `%${filters.location}%`);
    }
    if (filters.type) {
      query = query.eq('employment_type', String(filters.type));
    }
    if (filters.experienceLevel) {
      query = query.eq('experience_level', String(filters.experienceLevel));
    }
    if (filters.company) {
      query = query.eq('company_id', String(filters.company));
    }
    if (filters.salaryMin) {
      query = query.gte('salary_max', Number(filters.salaryMin));
    }
    if (filters.salaryMax) {
      query = query.lte('salary_min', Number(filters.salaryMax));
    }

    query = query
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
      .range(skip, skip + limit - 1);

    const { data, count, error } = await query;

    if (!error && data && data.length > 0) {
      const normalized = data.map(normalizeDbJob);
      const total = count || data.length;
      return {
        data: normalized,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };
    }
  } catch (err: any) {
    console.warn(`[JobService] Supabase query failed: ${err.message}, falling back to Adzuna.`);
  }

  // Fallback: Fetch directly from Adzuna API
  const { total, data: adzunaJobs } = await fetchAdzunaJobs({
    search: filters.search,
    location: filters.location,
    type: filters.type,
    salaryMin: filters.salaryMin,
    salaryMax: filters.salaryMax,
    experienceLevel: filters.experienceLevel,
    page,
    limit,
  });

  return {
    data: adzunaJobs,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit) || 1,
  };
}

export async function getFeaturedJobs(): Promise<Job[]> {
  try {
    const { data, error } = await supabase
      .from('jobs')
      .select('*, company:companies(*)')
      .eq('status', 'active')
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(6);

    if (!error && data && data.length > 0) {
      return data.map(normalizeDbJob);
    }
  } catch (err) {}

  // Fallback to top jobs from Adzuna
  const { data } = await fetchAdzunaJobs({ limit: 6 });
  return data.map((j, i) => ({ ...j, isFeatured: i < 2 }));
}

export async function getJobById(id: string): Promise<Job | null> {
  // Check if this is an external Adzuna job ID (e.g. adzuna-12345)
  if (id.startsWith('adzuna-')) {
    const adzunaId = id.replace('adzuna-', '');
    try {
      const appId = process.env.ADZUNA_APP_ID || '360a61f8';
      const appKey = process.env.ADZUNA_APP_KEY || 'c42db278405aa238b7f778a36878a90d';
      const res = await fetch(
        `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${appId}&app_key=${appKey}&what=${adzunaId}&content-type=application/json`,
        { next: { revalidate: 300 } }
      );
      if (res.ok) {
        const json = await res.json();
        const found = (json.results || []).find((j: AdzunaRawJob) => String(j.id) === adzunaId) || json.results?.[0];
        if (found) return normalizeAdzunaJob(found);
      }
    } catch (err) {}
  }

  // Query Supabase for database job
  try {
    const { data, error } = await supabase
      .from('jobs')
      .select('*, company:companies(*)')
      .eq('id', id)
      .maybeSingle();

    if (!error && data) {
      return normalizeDbJob(data);
    }
  } catch (err) {}

  return null;
}

export function normalizeDbJob(job: any): Job {
  return {
    id: job.id,
    externalId: job.external_id || job.id,
    source: (job.source as 'adzuna' | 'internal') || 'internal',
    title: job.title,
    description: job.description || '',
    requirements: job.requirements || [],
    responsibilities: job.responsibilities || [],
    company: {
      id: job.company?.id || job.company_id,
      name: job.company?.name || 'Technology Enterprise',
      logoUrl: job.company?.logo_url || undefined,
      industry: job.company?.industry || 'Technology',
      size: job.company?.size_range || '100-500 employees',
      location: job.company?.location || job.location,
    },
    location: job.location,
    type: job.employment_type || 'full-time',
    salaryMin: job.salary_min || undefined,
    salaryMax: job.salary_max || undefined,
    currency: job.currency || 'INR',
    experienceLevel: job.experience_level || 'mid',
    skills: job.skills || ['Technology'],
    status: job.status || 'active',
    isFeatured: Boolean(job.is_featured),
    applicantsCount: job.applicants_count || 0,
    postedAt: job.published_at || job.created_at || new Date().toISOString(),
    recruiter: job.recruiter_id || job.recruiter || 'enterprise',
    sourceUrl: job.source_url || `/jobs/${job.id}`,
  };
}
