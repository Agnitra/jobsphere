'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import Button, { buttonVariants } from '@/components/ui/Button';
import RelativeTime from '@/components/common/RelativeTime';
import { useMyApplications, useWithdrawApplication } from '@/lib/hooks/useApplications';
import { Briefcase, MapPin, ExternalLink, Trash2 } from 'lucide-react';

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

export default function ApplicationsPage() {
  const { data: applications = [], isLoading } = useMyApplications();
  const withdrawMutation = useWithdrawApplication();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Applications</h1>
        <p className="mt-1 text-muted-foreground">{applications.length} total applications</p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-28 animate-pulse rounded-2xl bg-background" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-background/30 py-20 text-center">
          <Briefcase className="mx-auto mb-4 h-12 w-12 text-slate-600" />
          <p className="text-lg font-medium text-muted-foreground">No applications yet</p>
          <p className="mt-2 text-sm text-muted">Start applying to jobs to see them here.</p>
          <Link href="/jobs" className={buttonVariants({ variant: 'outline', className: 'mt-6' })}>
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((application) => (
            <div
              key={application.id}
              className="rounded-2xl border border-border bg-background/60 p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 to-purple-600/20 text-sm font-bold text-foreground">
                  {application.job.company.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/jobs/${application.job.id}`}
                        className="font-semibold text-foreground transition-colors hover:text-violet-400"
                      >
                        {application.job.title}
                      </Link>
                      <p className="mt-0.5 text-sm text-muted-foreground">{application.job.company.name}</p>
                    </div>
                    <Badge variant={STATUS_VARIANT[application.status] ?? 'default'} dot>
                      {application.status}
                    </Badge>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {application.job.location}
                    </span>
                    <span>
                      Applied <RelativeTime date={application.appliedAt} />
                    </span>
                    <span>
                      Updated <RelativeTime date={application.updatedAt} />
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <Link
                  href={`/jobs/${application.job.id}`}
                  className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                >
                  <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                  View Job
                </Link>
                {application.status !== 'withdrawn' && application.status !== 'rejected' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:bg-red-500/10"
                    leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                    isLoading={withdrawMutation.isPending}
                    onClick={() => withdrawMutation.mutate(application.id)}
                  >
                    Withdraw
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
