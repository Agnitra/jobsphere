import ContentPlaceholder from '@/components/common/ContentPlaceholder';

export default function RecruiterSettingsPage() {
  return (
    <ContentPlaceholder
      title="Recruiter Settings"
      description="Recruiter account and team configuration can be added here next."
      primaryHref="/dashboard/recruiter"
      primaryLabel="Back to Dashboard"
      secondaryHref="/dashboard/recruiter/jobs"
      secondaryLabel="View Jobs"
    />
  );
}
