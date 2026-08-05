'use client';

import JobCard from '@/components/jobs/JobCard';
import { useSavedJobs } from '@/lib/hooks/useApplications';

export default function SavedJobsPage() {
  const { data: savedJobs = [], isLoading } = useSavedJobs();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Saved Jobs</h1>
        <p className="mt-1 text-muted-foreground">{savedJobs.length} jobs saved for later.</p>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-border bg-background/60 p-8 text-muted-foreground">
          Loading saved jobs...
        </div>
      ) : savedJobs.length === 0 ? (
        <div className="rounded-2xl border border-border bg-background/60 p-8 text-muted-foreground">
          Save jobs from the listings page to keep them here.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {savedJobs.map((savedJob) => (
            <JobCard key={savedJob.id} job={savedJob.job} />
          ))}
        </div>
      )}
    </div>
  );
}
