import ContentPlaceholder from '@/components/common/ContentPlaceholder';

export default function ForgotPasswordPage() {
  return (
    <ContentPlaceholder
      title="Reset Password"
      description="Password reset is not wired to a backend in this demo, but the route is now available and no longer dead-ends."
      primaryHref="/login"
      primaryLabel="Back to Login"
      secondaryHref="/register"
      secondaryLabel="Create Account"
    />
  );
}
