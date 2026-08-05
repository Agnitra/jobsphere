import type { Metadata } from 'next';
import JobDetailClient from './JobDetailClient';
import { notFound } from 'next/navigation';
import { Job } from '@/types';
import { serverApiGet } from '@/lib/api/server';

interface Props {
  params: Promise<{ id: string }>;
}

// ── Static metadata per job (SSR) ─────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await serverApiGet<Job | null>(`/jobs/${id}`, null);
  if (!job) return { title: 'Job Not Found' };

  return {
    title: `${job.title} at ${job.company.name}`,
    description: job.description.slice(0, 160),
    openGraph: {
      title: `${job.title} at ${job.company.name}`,
      description: job.description.slice(0, 160),
      type: 'website',
    },
  };
}

// ── Generate static params for featured jobs ──────────────────────────────────
export function generateStaticParams() {
  return [];
}

export default async function JobDetailPage({ params }: Props) {
  const { id } = await params;
  const job = await serverApiGet<Job | null>(`/jobs/${id}`, null);
  if (!job) notFound();

  return <JobDetailClient job={job} />;
}
