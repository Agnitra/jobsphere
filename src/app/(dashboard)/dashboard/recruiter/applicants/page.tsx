'use client';

import { useSearchParams } from 'next/navigation';
import Badge from '@/components/ui/Badge';
import RelativeTime from '@/components/common/RelativeTime';
import { useJobApplications, useRecruiterApplications } from '@/lib/hooks/useApplications';

export default function RecruiterApplicantsPage() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get('job');
  const jobApplicationsQuery = useJobApplications(jobId ?? '');
  const recruiterApplicationsQuery = useRecruiterApplications();
  const applications = jobId
    ? jobApplicationsQuery.data ?? []
    : recruiterApplicationsQuery.data ?? [];
  const isLoading = jobId ? jobApplicationsQuery.isLoading : recruiterApplicationsQuery.isLoading;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Applicants</h1>
        <p className="mt-1 text-muted-foreground">Review recent applications for your roles.</p>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="rounded-2xl border border-border bg-background/60 p-5 text-muted-foreground">
            Loading applicants...
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-2xl border border-border bg-background/60 p-5 text-muted-foreground">
            No applications yet.
          </div>
        ) : applications.map((application) => (
          <div key={application.id} className="rounded-2xl border border-border bg-background/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-foreground">{application.applicant.name}</p>
                <p className="text-sm text-muted-foreground">
                  {application.job.title} · Applied <RelativeTime date={application.appliedAt} />
                </p>
              </div>
              <Badge variant="info">{application.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
