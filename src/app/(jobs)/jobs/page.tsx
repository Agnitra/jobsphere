import type { Metadata } from 'next';
import JobsClient from './JobsClient';

export const metadata: Metadata = {
  title: 'Browse Jobs',
  description:
    'Browse thousands of engineering, design, product, and marketing jobs. Filter by location, type, salary, and more.',
};

export default function JobsPage() {
  return <JobsClient />;
}
