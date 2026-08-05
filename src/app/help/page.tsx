import ContentPlaceholder from '@/components/common/ContentPlaceholder';

export default function HelpPage() {
  return (
    <ContentPlaceholder
      title="Help Center"
      description="Need help using the platform? Start with the jobs and dashboard flows, which are now fully functional in this demo."
      primaryHref="/login"
      primaryLabel="Sign In"
    />
  );
}
