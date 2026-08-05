import ContentPlaceholder from '@/components/common/ContentPlaceholder';

export default function PrivacyPage() {
  return (
    <ContentPlaceholder
      title="Privacy Policy"
      description="This demo app stores auth state locally in your browser and uses mock application data for showcase flows."
      primaryHref="/register"
      primaryLabel="Create an Account"
    />
  );
}
