'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/Button';
import RelativeTime from '@/components/common/RelativeTime';
import { useMyPostedJobs } from '@/lib/hooks/useJobs';

export default function RecruiterJobsPage() {
  const { data: jobs = [] } = useMyPostedJobs();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Posted Jobs</h1>
          <p className="mt-1 text-muted-foreground">Manage the roles your team has published.</p>
        </div>
        <Link href="/dashboard/recruiter/post" className={buttonVariants()}>
          Post New Job
        </Link>
      </div>

      <div className="space-y-3">
        {jobs.map((job) => (
          <div key={job.id} className="rounded-2xl border border-border bg-background/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <Link href={`/jobs/${job.id}`} className="text-lg font-semibold text-foreground hover:text-violet-400">
                  {job.title}
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">
                  Posted <RelativeTime date={job.postedAt} /> · {job.applicantsCount} applicants
                </p>
              </div>
              <Badge variant={job.status === 'active' ? 'success' : 'default'}>{job.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
