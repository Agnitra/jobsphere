import { Job } from '@/types';

export interface AdzunaRawJob {
  id: string;
  title: string;
  description: string;
  company: {
    display_name: string;
  };
  location: {
    display_name: string;
    area?: string[];
  };
  category?: {
    label: string;
    tag: string;
  };
  contract_type?: string;
  contract_time?: string;
  salary_min?: number;
  salary_max?: number;
  redirect_url: string;
  created: string;
}

export interface AdzunaSearchResponse {
  count: number;
  results: AdzunaRawJob[];
}

const DEFAULT_APP_ID = '360a61f8';
const DEFAULT_APP_KEY = 'c42db278405aa238b7f778a36878a90d';

export async function fetchAdzunaJobs(filters: {
  search?: string;
  location?: string;
  type?: string;
  salaryMin?: number;
  salaryMax?: number;
  experienceLevel?: string;
  page?: number;
  limit?: number;
}): Promise<{ total: number; data: Job[] }> {
  const appId = process.env.ADZUNA_APP_ID || DEFAULT_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY || DEFAULT_APP_KEY;

  const country = 'in'; // Target India listings by default
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 12;

  const url = new URL(`https://api.adzuna.com/v1/api/jobs/${country}/search/${page}`);
  url.searchParams.set('app_id', appId);
  url.searchParams.set('app_key', appKey);
  url.searchParams.set('results_per_page', String(limit));
  url.searchParams.set('content-type', 'application/json');

  if (filters.search) {
    url.searchParams.set('what', filters.search);
  }
  if (filters.location) {
    url.searchParams.set('where', filters.location);
  }
  if (filters.salaryMin) {
    url.searchParams.set('salary_min', String(filters.salaryMin));
  }
  if (filters.salaryMax) {
    url.searchParams.set('salary_max', String(filters.salaryMax));
  }

  try {
    const res = await fetch(url.toString(), {
      next: { revalidate: 300 }, // Cache 5 min
    });

    if (!res.ok) {
      console.warn(`[Adzuna API] Request failed with status ${res.status}`);
      return { total: 0, data: [] };
    }

    const json: AdzunaSearchResponse = await res.json();
    const data = (json.results || []).map(normalizeAdzunaJob);

    return {
      total: json.count || data.length,
      data,
    };
  } catch (err: any) {
    console.error(`[Adzuna API] Failed to fetch: ${err.message}`);
    return { total: 0, data: [] };
  }
}

export function normalizeAdzunaJob(job: AdzunaRawJob): Job {
  const cleanTitle = (job.title || '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/&amp;/g, '&')
    .trim();

  const cleanDescription = (job.description || '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/&amp;/g, '&')
    .trim();

  const companyName = job.company?.display_name || 'Technology Enterprise';
  const companyId = `comp-adzuna-${slugify(companyName)}`;

  let type: Job['type'] = 'full-time';
  if (job.contract_time === 'part_time') type = 'part-time';
  if (job.contract_type === 'contract') type = 'contract';
  if (cleanTitle.toLowerCase().includes('intern')) type = 'internship';
  if (cleanTitle.toLowerCase().includes('remote') || (job.location?.display_name || '').toLowerCase().includes('remote')) {
    type = 'remote';
  }

  let experienceLevel: Job['experienceLevel'] = 'mid';
  const lowerTitle = cleanTitle.toLowerCase();
  if (lowerTitle.includes('senior') || lowerTitle.includes('sr.') || lowerTitle.includes('lead')) {
    experienceLevel = 'senior';
  } else if (lowerTitle.includes('junior') || lowerTitle.includes('jr.') || lowerTitle.includes('entry') || lowerTitle.includes('graduate')) {
    experienceLevel = 'entry';
  } else if (lowerTitle.includes('principal') || lowerTitle.includes('staff') || lowerTitle.includes('head')) {
    experienceLevel = 'lead';
  } else if (lowerTitle.includes('director') || lowerTitle.includes('vp') || lowerTitle.includes('chief')) {
    experienceLevel = 'executive';
  }

  const sentences = cleanDescription.split('. ').filter((s) => s.trim().length > 10);
  const requirements = sentences.slice(0, 3).map((s) => (s.endsWith('.') ? s : `${s}.`));
  const responsibilities = sentences.slice(3, 6).map((s) => (s.endsWith('.') ? s : `${s}.`));

  return {
    id: `adzuna-${job.id}`,
    externalId: String(job.id),
    source: 'adzuna',
    title: cleanTitle,
    description: cleanDescription,
    requirements: requirements.length > 0 ? requirements : ['Strong technical problem solving skills', 'Experience in modern software workflows'],
    responsibilities: responsibilities.length > 0 ? responsibilities : ['Collaborate with engineering and product teams', 'Deliver reliable, scalable solutions'],
    company: {
      id: companyId,
      name: companyName,
      logoUrl: undefined,
      industry: job.category?.label || 'Technology',
      size: '100-500 employees',
      location: job.location?.display_name || 'India',
    },
    location: job.location?.display_name || 'India',
    type,
    salaryMin: job.salary_min ? Math.round(job.salary_min) : undefined,
    salaryMax: job.salary_max ? Math.round(job.salary_max) : undefined,
    currency: 'INR',
    experienceLevel,
    skills: [job.category?.label || 'Technology'],
    status: 'active',
    isFeatured: false,
    applicantsCount: 0,
    postedAt: parseIsoDate(job.created),
    recruiter: 'adzuna',
    sourceUrl: job.redirect_url,
  };
}

function parseIsoDate(dateStr?: string): string {
  if (!dateStr) return new Date().toISOString();
  const d = new Date(dateStr);
  return !Number.isNaN(d.getTime()) ? d.toISOString() : new Date().toISOString();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .trim();
}
