'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { buttonVariants } from '@/components/ui/Button';
import RelativeTime from '@/components/common/RelativeTime';
import { useMyPostedJobs } from '@/lib/hooks/useJobs';
import { Briefcase, Users, TrendingUp, PlusCircle, Eye, ArrowRight } from 'lucide-react';

export default function RecruiterDashboard() {
  const { data: postedJobs = [], isLoading } = useMyPostedJobs();

  const stats = [
    { label: 'Posted Jobs', value: postedJobs.length, icon: Briefcase, color: 'text-violet-400' },
    {
      label: 'Total Applicants',
      value: postedJobs.reduce((count, job) => count + job.applicantsCount, 0),
      icon: Users,
      color: 'text-blue-400',
    },
    {
      label: 'Active Listings',
      value: postedJobs.filter((job) => job.status === 'active').length,
      icon: TrendingUp,
      color: 'text-emerald-400',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Recruiter Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Manage your job listings and applicants.</p>
        </div>
        <Link href="/dashboard/recruiter/post" className={buttonVariants()}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Post a Job
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-border bg-background/60 p-5">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-foreground">{value}</span>
              <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Your Job Listings</h2>
          <Link
            href="/dashboard/recruiter/jobs"
            className="flex items-center gap-1 text-sm text-violet-400 transition-colors hover:text-violet-300"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-24 animate-pulse rounded-2xl bg-background" />
            ))}
          </div>
        ) : postedJobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-background/30 py-16 text-center">
            <Briefcase className="mx-auto mb-3 h-10 w-10 text-slate-600" />
            <p className="text-muted-foreground">No jobs posted yet.</p>
            <Link href="/dashboard/recruiter/post" className={buttonVariants({ size: 'sm', className: 'mt-4' })}>
              Post Your First Job
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {postedJobs.map((job) => (
              <div
                key={job.id}
                className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 px-5 py-4"
              >
                <div className="min-w-0 flex-1">
                  <Link href={`/jobs/${job.id}`}>
                    <p className="text-sm font-medium text-foreground transition-colors hover:text-violet-400">
                      {job.title}
                    </p>
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {job.applicantsCount} applicants · Posted <RelativeTime date={job.postedAt} />
                  </p>
                </div>
                <Badge variant={job.status === 'active' ? 'success' : 'default'} dot>
                  {job.status}
                </Badge>
                <Link
                  href={`/dashboard/recruiter/applicants?job=${job.id}`}
                  className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                >
                  <Eye className="h-4 w-4 mr-1.5" />
                  Applicants
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
