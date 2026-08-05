import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { MapPin, Briefcase, Users } from 'lucide-react';

export interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  website?: string;
  industry: string;
  size: string;
  location: string;
  description?: string;
}

export interface CompanyCardProps {
  company: Company;
  openRoles?: number;
  className?: string;
}

export default function CompanyCard({ company, openRoles = 0, className }: CompanyCardProps) {
  const isHiring = openRoles > 0;

  return (
    <article
      className={cn(
        'group relative flex flex-col justify-between rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300',
        'hover:-translate-y-0.5 hover:shadow-md hover:border-border/80',
        className
      )}
      aria-label={`Company profile for ${company.name}`}
    >
      <div>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border/50 bg-background overflow-hidden relative">
            {company.logoUrl ? (
              <Image 
                src={company.logoUrl} 
                alt={`${company.name} logo`} 
                fill
                className="object-contain p-2"
              />
            ) : (
              <Briefcase className="h-6 w-6 text-muted-foreground" />
            )}
          </div>
          
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {company.name}
            </h2>
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Briefcase className="h-3 w-3" />
                {company.industry}
              </span>
              <span>&bull;</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {company.location}
              </span>
            </div>
          </div>
        </div>

        {company.description && (
          <p className="mt-4 line-clamp-2 text-sm text-muted-foreground/90 leading-relaxed">
            {company.description}
          </p>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
        <div className="flex flex-wrap items-center gap-2">
           {isHiring ? (
            <span className="inline-flex items-center rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Hiring
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
            <Users className="h-3 w-3" />
            {company.size}
          </span>
        </div>
        
        {isHiring && (
           <Link 
            href={`/jobs?company=${company.id}`}
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 rounded-sm"
          >
            {openRoles} {openRoles === 1 ? 'Role' : 'Roles'} &rarr;
          </Link>
        )}
      </div>
      
      {/* Absolute entire card link fallback when there are no roles to link specifically */}
      {!isHiring && company.website && (
        <Link 
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 rounded-xl"
          aria-label={`Visit ${company.name} website`}
        />
      )}
    </article>
  );
}
