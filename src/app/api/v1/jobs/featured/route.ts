import { NextResponse } from 'next/server';
import { getFeaturedJobs } from '@/lib/services/job.service';

export async function GET() {
  const featured = await getFeaturedJobs();

  return NextResponse.json({
    success: true,
    data: featured,
  });
}
