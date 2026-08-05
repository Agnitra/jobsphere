'use client';

import Link from 'next/link';
import JobCard from '@/components/jobs/JobCard';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import RelativeTime from '@/components/common/RelativeTime';
import { useMyApplications } from '@/lib/hooks/useApplications';
import { useJobs } from '@/lib/hooks/useJobs';
import { useAuthStore } from '@/store/auth.store';
import { useSavedJobsStore } from '@/store/ui.store';
import { Briefcase, BookmarkCheck, TrendingUp, Clock, ArrowRight, Send } from 'lucide-react';

const STATUS_VARIANT: Record<
  string,
  'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
> = {
  pending: 'default',
  reviewing: 'info',
  interview: 'purple',
  offered: 'success',
  rejected: 'danger',
  withdrawn: 'warning',
};

export default function SeekerDashboard() {
  const { user, hasHydrated } = useAuthStore();
  const { data: applications = [], isLoading } = useMyApplications();
  const { savedJobIds } = useSavedJobsStore();
  const { data: jobsData } = useJobs({ limit: 3 });

  const stats = [
    { label: 'Applications Sent', value: applications.length, icon: Send, color: 'text-violet-400' },
    { label: 'Saved Jobs', value: savedJobIds.size, icon: BookmarkCheck, color: 'text-blue-400' },
    {
      label: 'Interviews',
      value: applications.filter((application) => application.status === 'interview').length,
      icon: TrendingUp,
      color: 'text-emerald-400',
    },
    {
      label: 'Pending Review',
      value: applications.filter((application) => application.status === 'reviewing').length,
      icon: Clock,
      color: 'text-amber-400',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Good day, {hasHydrated && user ? user.name.split(' ')[0] : 'there'}
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here&apos;s what&apos;s happening with your job search.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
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
          <h2 className="text-lg font-semibold text-foreground">Recent Applications</h2>
          <Link
            href="/dashboard/seeker/applications"
            className="flex items-center gap-1 text-sm text-violet-400 transition-colors hover:text-violet-300"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-20 animate-pulse rounded-2xl bg-background" />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-border bg-background/30 py-12 text-center">
            <Briefcase className="mx-auto mb-3 h-10 w-10 text-slate-600" />
            <p className="text-muted-foreground">No applications yet.</p>
            <Link href="/jobs" className="mt-4 inline-block">
              <Button size="sm" variant="outline">
                Browse Jobs
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.slice(0, 5).map((application) => (
              <div
                key={application.id}
                className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 px-5 py-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-purple-600/20 text-xs font-bold text-foreground">
                  {application.job.company.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{application.job.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {application.job.company.name} · Applied <RelativeTime date={application.appliedAt} />
                  </p>
                </div>
                <Badge variant={STATUS_VARIANT[application.status] ?? 'default'} dot>
                  {application.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>

      {jobsData?.data && jobsData.data.length > 0 && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recommended for You</h2>
            <Link
              href="/jobs"
              className="flex items-center gap-1 text-sm text-violet-400 transition-colors hover:text-violet-300"
            >
              Browse all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobsData.data.slice(0, 3).map((job) => (
              <JobCard key={job.id} job={job} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
