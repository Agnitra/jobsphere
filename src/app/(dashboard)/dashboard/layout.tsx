import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Manage your job applications, saved jobs, and profile.',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      <DashboardSidebar />
      <div className="flex-1 overflow-y-auto bg-background">
        <div className="p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
