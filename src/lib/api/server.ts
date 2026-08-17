import { getFeaturedJobs, getJobById } from '@/lib/services/job.service';
import { getCompanies } from '@/lib/services/company.service';

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}/api/v1` : 'http://localhost:3000/api/v1');

function unwrapApiResponse<T>(payload: T | { success?: boolean; data?: T }): T {
  if (
    payload &&
    typeof payload === 'object' &&
    'success' in payload &&
    'data' in payload
  ) {
    return (payload as { data: T }).data;
  }

  return payload as T;
}

export async function serverApiGet<T>(path: string, fallback: T): Promise<T> {
  // Direct Server-Side Resolution for SSR performance & 100% deployment reliability
  try {
    if (path === '/jobs/featured') {
      const data = await getFeaturedJobs();
      return (data as unknown) as T;
    }
    if (path === '/companies') {
      const data = await getCompanies();
      return (data as unknown) as T;
    }
    if (path.startsWith('/jobs/')) {
      const id = path.replace('/jobs/', '');
      const data = await getJobById(id);
      return (data as unknown) as T;
    }
  } catch (err) {
    console.warn(`[serverApiGet] Direct service call failed for ${path}:`, err);
  }

  // Fallback to HTTP fetch if needed
  try {
    const response = await fetch(`${API_URL}${path}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) return fallback;
    return unwrapApiResponse<T>(await response.json());
  } catch {
    return fallback;
  }
}
