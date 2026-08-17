import { CompanyWithOpenRoles, Company } from '@/types';
import { supabase, getJobs } from './job.service';

export async function getCompanies(): Promise<CompanyWithOpenRoles[]> {
  try {
    const [companiesRes, jobsRes] = await Promise.all([
      supabase.from('companies').select('*').order('name', { ascending: true }),
      supabase.from('jobs').select('company_id').eq('status', 'active'),
    ]);

    const companies = companiesRes.data || [];
    const activeJobs = jobsRes.data || [];

    const countsMap = new Map<string, number>();
    for (const job of activeJobs) {
      if (job.company_id) {
        countsMap.set(job.company_id, (countsMap.get(job.company_id) || 0) + 1);
      }
    }

    if (companies.length > 0) {
      return companies.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug || slugify(c.name),
        logoUrl: c.logo_url || undefined,
        website: c.website_url || undefined,
        industry: c.industry || 'Technology',
        size: c.size_range || '100-500 employees',
        location: c.location || 'India',
        description: c.description || '',
        openRoles: countsMap.get(c.id) || 0,
      }));
    }
  } catch (err: any) {
    console.warn(`[CompanyService] Supabase query failed: ${err.message}`);
  }

  // Fallback: Extract hiring companies from live job listings
  const jobList = await getJobs({ limit: 50 });
  const compMap = new Map<string, CompanyWithOpenRoles>();

  for (const j of jobList.data) {
    if (j.company && j.company.id) {
      const existing = compMap.get(j.company.id) || {
        id: j.company.id,
        name: j.company.name,
        slug: slugify(j.company.name),
        logoUrl: j.company.logoUrl,
        website: undefined,
        industry: j.company.industry || 'Technology',
        size: j.company.size || '100-500 employees',
        location: j.company.location || j.location,
        description: `Active enterprise partner recruiting on Jobsphere in ${j.company.industry || 'Technology'}.`,
        openRoles: 0,
      };
      existing.openRoles += 1;
      compMap.set(j.company.id, existing);
    }
  }

  return Array.from(compMap.values());
}

export async function getCompanyById(id: string): Promise<Company | null> {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (!error && data) {
      return {
        id: data.id,
        name: data.name,
        slug: data.slug,
        logoUrl: data.logo_url || undefined,
        website: data.website_url || undefined,
        industry: data.industry || 'Technology',
        size: data.size_range || '100-500 employees',
        location: data.location || 'India',
        description: data.description || '',
      };
    }
  } catch (err) {}

  const companies = await getCompanies();
  return companies.find((c) => c.id === id || c.slug === id) || null;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .trim();
}
