'use client';

import { useJobFiltersStore } from '@/store/ui.store';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { Search, MapPin, X } from 'lucide-react';
import { SelectOption } from '@/types';

const JOB_TYPE_OPTIONS: SelectOption[] = [
  { label: 'All Types', value: '' },
  { label: 'Full-time', value: 'full-time' },
  { label: 'Part-time', value: 'part-time' },
  { label: 'Contract', value: 'contract' },
  { label: 'Freelance', value: 'freelance' },
  { label: 'Internship', value: 'internship' },
  { label: 'Remote', value: 'remote' },
];

const EXPERIENCE_OPTIONS: SelectOption[] = [
  { label: 'All Levels', value: '' },
  { label: 'Entry Level', value: 'entry' },
  { label: 'Mid Level', value: 'mid' },
  { label: 'Senior', value: 'senior' },
  { label: 'Lead', value: 'lead' },
  { label: 'Executive', value: 'executive' },
];

export default function JobFilters() {
  const { filters, setFilter, resetFilters } = useJobFiltersStore();
  const hasActiveFilters =
    !!filters.search ||
    !!filters.location ||
    !!filters.type ||
    !!filters.experienceLevel;

  return (
    <aside className="flex flex-col gap-4">
      {/* Search */}
      <Input
        label="Search"
        placeholder="Job title, skills, company…"
        leftIcon={<Search className="h-4 w-4" />}
        value={filters.search ?? ''}
        onChange={(e) => setFilter('search', e.target.value)}
      />

      {/* Location */}
      <Input
        label="Location"
        placeholder="City, state, or remote"
        leftIcon={<MapPin className="h-4 w-4" />}
        value={filters.location ?? ''}
        onChange={(e) => setFilter('location', e.target.value)}
      />

      {/* Job type */}
      <Select
        label="Job Type"
        options={JOB_TYPE_OPTIONS}
        value={filters.type ?? ''}
        onChange={(e) => setFilter('type', e.target.value as typeof filters.type)}
      />

      {/* Experience */}
      <Select
        label="Experience Level"
        options={EXPERIENCE_OPTIONS}
        value={filters.experienceLevel ?? ''}
        onChange={(e) =>
          setFilter('experienceLevel', e.target.value as typeof filters.experienceLevel)
        }
      />

      {/* Salary range */}
      <div>
        <p className="mb-1.5 text-sm font-medium text-muted-foreground">Salary Range (USD)</p>
        <div className="flex gap-2">
          <Input
            placeholder="Min"
            type="number"
            value={filters.salaryMin ?? ''}
            onChange={(e) =>
              setFilter('salaryMin', e.target.value ? Number(e.target.value) : undefined)
            }
          />
          <Input
            placeholder="Max"
            type="number"
            value={filters.salaryMax ?? ''}
            onChange={(e) =>
              setFilter('salaryMax', e.target.value ? Number(e.target.value) : undefined)
            }
          />
        </div>
      </div>

      {/* Reset */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          leftIcon={<X className="h-4 w-4" />}
          onClick={resetFilters}
        >
          Clear Filters
        </Button>
      )}
    </aside>
  );
}
