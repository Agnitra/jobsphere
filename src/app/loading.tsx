import SuitcaseLoader from '@/components/ui/SuitcaseLoader';

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
      <SuitcaseLoader size="lg" text="JobSphere" subtext="Finding your next opportunity..." />
    </div>
  );
}
