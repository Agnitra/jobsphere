'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Briefcase,
  BookmarkCheck,
  Users,
  PlusCircle,
  Settings,
} from 'lucide-react';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';

const SEEKER_NAV = [
  { href: '/dashboard/seeker', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/seeker/applications', label: 'Applications', icon: Briefcase },
  { href: '/dashboard/seeker/saved', label: 'Saved', icon: BookmarkCheck },
  { href: '/dashboard/seeker/settings', label: 'Settings', icon: Settings },
];

const RECRUITER_NAV = [
  { href: '/dashboard/recruiter', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/recruiter/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/dashboard/recruiter/applicants', label: 'Applicants', icon: Users },
  { href: '/dashboard/recruiter/post', label: 'Post', icon: PlusCircle },
  { href: '/dashboard/recruiter/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const navItems = user?.role === 'recruiter' ? RECRUITER_NAV : SEEKER_NAV;

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-4rem)] overflow-hidden">
      {/* Sidebar - Desktop Only */}
      <DashboardSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-background">
        {/* Mobile Horizontal Navigation Tabs */}
        <div className="shrink-0 flex border-b border-border bg-card overflow-x-auto md:hidden scrollbar-none py-1.5 px-4 shadow-sm">
          <div className="flex gap-2">
            {navItems.map(({ href, label, icon: Icon, exact }) => {
              const isActive = exact ? pathname === href : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap rounded-lg border transition-all my-1',
                    isActive
                      ? 'border-violet-500/20 bg-violet-500/10 text-violet-300'
                      : 'border-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Content Children */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
