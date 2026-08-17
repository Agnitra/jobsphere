import type { Metadata } from 'next';
import CompanyCard from '@/components/companies/CompanyCard';
import { Company } from '@/types';
import { serverApiGet } from '@/lib/api/server';

export const metadata: Metadata = {
  title: 'Companies',
  description: 'Explore the top engineering and design companies hiring on Jobsphere.',
};

type CompanyWithOpenRoles = Company & { openRoles?: number };

export default async function CompaniesPage() {
  const companies = await serverApiGet<CompanyWithOpenRoles[]>('/companies', []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Enterprise Partners
        </h1>
        <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl">
          Discover a curated set of world-class teams actively recruiting for specialized engineering, design, and product roles on Jobsphere.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-8">
        {companies.map((company) => (
          <CompanyCard
            key={company.id}
            company={company}
            openRoles={company.openRoles ?? 0}
          />
        ))}
      </div>
    </div>
  );
}
