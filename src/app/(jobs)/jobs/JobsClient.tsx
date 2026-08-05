'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import JobCard from '@/components/jobs/JobCard';
import JobFilters from '@/components/jobs/JobFilters';
import Button from '@/components/ui/Button';
import { useJobs } from '@/lib/hooks/useJobs';
import { useJobFiltersStore } from '@/store/ui.store';
import { Briefcase, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';

function JobCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-border bg-card p-5">
      <div className="flex gap-4">
        <div className="h-12 w-12 rounded-xl bg-muted" />
        <div className="flex-1 space-y-3">
          <div className="h-4 w-3/4 rounded bg-muted" />
          <div className="h-3 w-1/2 rounded bg-muted" />
          <div className="flex gap-2">
            <div className="h-5 w-16 rounded-full bg-muted" />
            <div className="h-5 w-20 rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JobsClient() {
  const searchParams = useSearchParams();
  const { filters, setFilter, setFilters } = useJobFiltersStore();
  const [showFilters, setShowFilters] = useState(false);
  const { data, isLoading, isError } = useJobs(filters);

  useEffect(() => {
    const company = searchParams.get('company') ?? '';
    const search = searchParams.get('search') ?? '';
    const location = searchParams.get('location') ?? '';
    setFilters({ company, search, location });
  }, [searchParams, setFilters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Browse Jobs</h1>
        {data && (
          <p className="mt-1 text-muted-foreground">
            <span className="font-medium text-foreground">{data.total}</span> opportunities available
          </p>
        )}
      </div>

      <div className="flex gap-8">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-background/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
              <SlidersHorizontal className="h-4 w-4 text-violet-400" />
              Filters
            </h2>
            <JobFilters />
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<SlidersHorizontal className="h-4 w-4" />}
              onClick={() => setShowFilters((open) => !open)}
            >
              Filters
            </Button>
          </div>

          {showFilters && (
            <div className="mb-6 rounded-2xl border border-border bg-background/60 p-5 lg:hidden">
              <JobFilters />
            </div>
          )}

          {isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <JobCardSkeleton key={index} />
              ))}
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/5 py-16 text-center">
              <p className="font-medium text-red-400">Failed to load jobs</p>
              <p className="mt-2 text-sm text-muted">Please try again later.</p>
            </div>
          ) : data?.data.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-background/30 py-20 text-center">
              <Briefcase className="mb-4 h-12 w-12 text-slate-600" />
              <p className="text-lg font-medium text-muted-foreground">No jobs found</p>
              <p className="mt-2 text-sm text-muted">Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                {data?.data.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>

              {data && data.totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<ChevronLeft className="h-4 w-4" />}
                    disabled={filters.page === 1}
                    onClick={() => setFilter('page', (filters.page ?? 1) - 1)}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Page {filters.page ?? 1} of {data.totalPages}
                  </span>
                  <Button
                    variant="secondary"
                    size="sm"
                    rightIcon={<ChevronRight className="h-4 w-4" />}
                    disabled={filters.page === data.totalPages}
                    onClick={() => setFilter('page', (filters.page ?? 1) + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
