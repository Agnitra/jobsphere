import SuitcaseLoader from '@/components/ui/SuitcaseLoader';

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <SuitcaseLoader size="lg" text="JobSphere" subtext="Loading active opportunities..." />
    </div>
  );
}
