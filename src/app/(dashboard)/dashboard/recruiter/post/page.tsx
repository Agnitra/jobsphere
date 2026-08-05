import ContentPlaceholder from '@/components/common/ContentPlaceholder';

export default function RecruiterPostPage() {
  return (
    <ContentPlaceholder
      title="Post a Job"
      description="This route is ready for a recruiter job-posting form. It now exists so dashboard navigation stays valid."
      primaryHref="/dashboard/recruiter/jobs"
      primaryLabel="View Posted Jobs"
      secondaryHref="/dashboard/recruiter"
      secondaryLabel="Back to Dashboard"
    />
  );
}
