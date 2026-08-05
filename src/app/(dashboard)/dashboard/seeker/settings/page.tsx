import ContentPlaceholder from '@/components/common/ContentPlaceholder';

export default function SeekerSettingsPage() {
  return (
    <ContentPlaceholder
      title="Seeker Settings"
      description="Profile editing can live here next. The route now resolves correctly and keeps dashboard navigation stable."
      primaryHref="/dashboard/seeker"
      primaryLabel="Back to Dashboard"
      secondaryHref="/jobs"
      secondaryLabel="Browse Jobs"
    />
  );
}
