'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import JobCard from '@/components/jobs/JobCard';
import JobFilters from '@/components/jobs/JobFilters';
import Button from '@/components/ui/Button';
import { useJobs } from '@/lib/hooks/useJobs';
import { useJobFiltersStore } from '@/store/ui.store';
import { Briefcase, ChevronLeft, ChevronRight, SlidersHorizontal, X } from 'lucide-react';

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
  const { filters, setFilter, setFilters, resetFilters } = useJobFiltersStore();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'salary-desc' | 'title-asc'>('date-desc');
  const { data, isLoading, isError } = useJobs(filters);

  useEffect(() => {
    const company = searchParams.get('company') ?? '';
    const search = searchParams.get('search') ?? '';
    const location = searchParams.get('location') ?? '';
    setFilters({ company, search, location });
  }, [searchParams, setFilters]);

  // Lock body scroll when mobile filter drawer is open
  useEffect(() => {
    if (showFilters) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showFilters]);

  const hasActiveFilters =
    !!filters.search ||
    !!filters.location ||
    !!filters.type ||
    !!filters.experienceLevel ||
    filters.salaryMin !== undefined ||
    filters.salaryMax !== undefined;

  const sortedJobs = data?.data
    ? [...data.data].sort((a, b) => {
        if (sortBy === 'date-desc') {
          return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
        }
        if (sortBy === 'date-asc') {
          return new Date(a.postedAt).getTime() - new Date(b.postedAt).getTime();
        }
        if (sortBy === 'salary-desc') {
          return (b.salaryMax ?? b.salaryMin ?? 0) - (a.salaryMax ?? a.salaryMin ?? 0);
        }
        if (sortBy === 'title-asc') {
          return a.title.localeCompare(b.title);
        }
        return 0;
      })
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Browse Jobs</h1>
          {data && (
            <p className="mt-1 text-muted-foreground">
              <span className="font-medium text-foreground">{data.total}</span> opportunities available
            </p>
          )}
        </div>
        <div className="hidden lg:block shrink-0">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date-desc' | 'date-asc' | 'salary-desc' | 'title-asc')}
            className="px-3 py-2.5 bg-card border border-border/80 rounded-xl text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-violet-500 min-h-[44px]"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="salary-desc">Highest Salary</option>
            <option value="title-asc">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="mb-6 flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-1">Active Filters:</span>
          {filters.search && (
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400">
              Search: {filters.search}
              <button onClick={() => setFilter('search', '')} className="focus:outline-none ml-1">
                <X className="h-3 w-3 hover:text-white" />
              </button>
            </span>
          )}
          {filters.location && (
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400">
              Location: {filters.location}
              <button onClick={() => setFilter('location', '')} className="focus:outline-none ml-1">
                <X className="h-3 w-3 hover:text-white" />
              </button>
            </span>
          )}
          {filters.type && (
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400 capitalize">
              Type: {filters.type.replace('-', ' ')}
              <button onClick={() => setFilter('type', '')} className="focus:outline-none ml-1">
                <X className="h-3 w-3 hover:text-white" />
              </button>
            </span>
          )}
          {filters.experienceLevel && (
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400 capitalize">
              Exp: {filters.experienceLevel}
              <button onClick={() => setFilter('experienceLevel', '')} className="focus:outline-none ml-1">
                <X className="h-3 w-3 hover:text-white" />
              </button>
            </span>
          )}
          {filters.salaryMin !== undefined && (
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400">
              Min: ${filters.salaryMin}
              <button onClick={() => setFilter('salaryMin', undefined)} className="focus:outline-none ml-1">
                <X className="h-3 w-3 hover:text-white" />
              </button>
            </span>
          )}
          {filters.salaryMax !== undefined && (
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400">
              Max: ${filters.salaryMax}
              <button onClick={() => setFilter('salaryMax', undefined)} className="focus:outline-none ml-1">
                <X className="h-3 w-3 hover:text-white" />
              </button>
            </span>
          )}
          <button
            onClick={resetFilters}
            className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors ml-1"
          >
            Clear All
          </button>
        </div>
      )}

      <div className="flex gap-8">
        {/* Desktop sidebar filters */}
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
          {/* Mobile triggers */}
          <div className="mb-6 flex gap-3 lg:hidden">
            <Button
              variant="secondary"
              className="flex-1 justify-center py-3 text-sm font-semibold rounded-xl border border-border min-h-[44px]"
              leftIcon={<SlidersHorizontal className="h-4 w-4 text-violet-400" />}
              onClick={() => setShowFilters(true)}
            >
              Filters
            </Button>
            
            <div className="relative flex-1">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date-desc' | 'date-asc' | 'salary-desc' | 'title-asc')}
                className="w-full h-full min-h-[44px] px-3 py-2 bg-card border border-border rounded-xl text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="salary-desc">Highest Salary</option>
                <option value="title-asc">Alphabetical</option>
              </select>
            </div>
          </div>

          {/* Mobile Bottom Drawer/Sheet for Filters */}
          {showFilters && (
            <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
              {/* Backdrop */}
              <div
                className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300"
                onClick={() => setShowFilters(false)}
              />
              {/* Slide-over from Left */}
              <div className="relative mr-auto flex h-full w-full max-w-xs flex-col bg-card p-6 shadow-2xl border-r border-border/50 animate-in slide-in-from-left duration-300">
                <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-4">
                  <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 text-violet-400" />
                    Filters
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="p-1 rounded-lg text-muted-foreground hover:bg-muted"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="flex-1 overflow-y-auto pr-1">
                  <JobFilters />
                </div>

                <div className="border-t border-border/50 pt-4 mt-4">
                  <Button
                    className="w-full justify-center min-h-[44px]"
                    onClick={() => setShowFilters(false)}
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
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
          ) : sortedJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-background/30 py-20 text-center">
              <Briefcase className="mb-4 h-12 w-12 text-slate-600" />
              <p className="text-lg font-medium text-muted-foreground">No jobs found</p>
              <p className="mt-2 text-sm text-muted">Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                {sortedJobs.map((job) => (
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
