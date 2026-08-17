'use client';

import Link from 'next/link';
import { Job } from '@/types';
import { formatSalary, cn } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import SaveJobButton from './SaveJobButton';
import RelativeTime from '@/components/common/RelativeTime';
import { MapPin, Clock, Briefcase } from 'lucide-react';

interface JobCardProps {
  job: Job;
  className?: string;
  compact?: boolean;
}

const JOB_TYPE_VARIANT: Record<string, 'success' | 'info' | 'warning' | 'purple' | 'default'> = {
  'full-time': 'success',
  'part-time': 'info',
  contract: 'warning',
  freelance: 'purple',
  internship: 'default',
  remote: 'info',
};

const COMPANY_COLORS = [
  'from-violet-600/20 to-purple-600/20',
  'from-blue-600/20 to-cyan-600/20',
  'from-emerald-600/20 to-teal-600/20',
  'from-orange-600/20 to-amber-600/20',
  'from-rose-600/20 to-pink-600/20',
  'from-indigo-600/20 to-violet-600/20',
];

function CompanyAvatar({ name, index }: { name: string; index?: number }) {
  const colorIndex = (index ?? name.charCodeAt(0)) % COMPANY_COLORS.length;

  return (
    <div
      className={cn(
        'flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm sm:text-base font-bold text-foreground shadow-sm ring-1 ring-border/50',
        COMPANY_COLORS[colorIndex]
      )}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}

export default function JobCard({ job, className, compact }: JobCardProps) {
  return (
    <article
      className={cn(
        'group/card relative rounded-xl border border-border bg-card p-5 sm:p-6 shadow-sm transition-all duration-300',
        'hover:-translate-y-0.5 hover:border-violet-500/30 hover:shadow-md dark:hover:shadow-[0_8px_30px_rgba(124,58,237,0.05)]',
        className
      )}
      aria-label={`${job.title} at ${job.company.name}`}
    >
      {/* Absolute Save Button (Desktop Only) */}
      <div className="hidden sm:block absolute right-5 top-5 z-10 transition-transform hover:scale-105">
        <SaveJobButton jobId={job.id} />
      </div>

      <Link
        href={`/jobs/${job.id}`}
        className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
          <div className="flex items-center justify-between w-full sm:w-auto shrink-0">
            <CompanyAvatar name={job.company.name} index={job.company.id.charCodeAt(1)} />
            {/* Mobile bookmark button inside header instead of absolute */}
            <div className="sm:hidden">
              <SaveJobButton jobId={job.id} />
            </div>
          </div>

          <div className="min-w-0 flex-1 w-full">
            {/* Title & Company */}
            <div className="sm:pr-12 w-full">
              <div className="mb-1.5 flex items-center flex-wrap gap-2">
                <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
                  {job.company.name}
                </span>
                {job.isFeatured ? (
                  <Badge variant="purple" dot className="py-0 text-[10px] uppercase tracking-wider">
                    Featured
                  </Badge>
                ) : null}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground transition-colors group-hover/card:text-violet-600 dark:group-hover/card:text-violet-400 break-words">
                {job.title}
              </h3>
            </div>

            {/* Metadata */}
            {!compact && (
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-violet-400/80" />
                  <span className="truncate">{job.location}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 shrink-0 text-violet-400/80" />
                  <span className="capitalize">{job.type.replace('-', ' ')}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 shrink-0 text-violet-400/80" />
                  <RelativeTime date={job.postedAt} />
                </span>
              </div>
            )}

            {/* Tags & Salary */}
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border/60 pt-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <Badge variant={JOB_TYPE_VARIANT[job.type] ?? 'default'} className="bg-background border-border/80">
                  {job.experienceLevel}
                </Badge>
                
                {!compact && job.skills.length > 0 && (
                  <>
                    <div className="hidden h-4 w-px bg-border sm:block" />
                    {job.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border/60 bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground/80 transition-colors group-hover/card:border-border"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 3 && (
                      <span className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
                        +{job.skills.length - 3} more
                      </span>
                    )}
                  </>
                )}
              </div>

              {(job.salaryMin || job.salaryMax) && (
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 self-start sm:self-auto">
                  {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
