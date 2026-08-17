import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Account',
  description: 'Access your Jobsphere account to apply for jobs and manage your profile.',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-3 sm:px-4 py-8 sm:py-16">
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  );
}
