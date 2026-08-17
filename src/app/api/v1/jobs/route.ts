import { NextRequest, NextResponse } from 'next/server';
import { getJobs } from '@/lib/services/job.service';
import { JobType, ExperienceLevel } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search') || undefined;
  const location = searchParams.get('location') || undefined;
  const type = (searchParams.get('type') as JobType) || undefined;
  const salaryMin = searchParams.get('salaryMin') ? Number(searchParams.get('salaryMin')) : undefined;
  const salaryMax = searchParams.get('salaryMax') ? Number(searchParams.get('salaryMax')) : undefined;
  const experienceLevel = (searchParams.get('experienceLevel') as ExperienceLevel) || undefined;
  const company = searchParams.get('company') || undefined;
  const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
  const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 12;

  const result = await getJobs({
    search,
    location,
    type,
    salaryMin,
    salaryMax,
    experienceLevel,
    company,
    page,
    limit,
  });

  return NextResponse.json({
    success: true,
    data: result,
  });
}
