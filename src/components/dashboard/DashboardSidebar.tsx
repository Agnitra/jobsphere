'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { cn } from '@/lib/utils';
import { authApi } from '@/lib/api/auth';
import {
  LayoutDashboard,
  Briefcase,
  BookmarkCheck,
  Users,
  PlusCircle,
  Settings,
  LogOut,
  ChevronRight,
} from 'lucide-react';

const SEEKER_NAV = [
  { href: '/dashboard/seeker', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/seeker/applications', label: 'My Applications', icon: Briefcase },
  { href: '/dashboard/seeker/saved', label: 'Saved Jobs', icon: BookmarkCheck },
  { href: '/dashboard/seeker/settings', label: 'Settings', icon: Settings },
];

const RECRUITER_NAV = [
  { href: '/dashboard/recruiter', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/recruiter/jobs', label: 'Posted Jobs', icon: Briefcase },
  { href: '/dashboard/recruiter/applicants', label: 'Applicants', icon: Users },
  { href: '/dashboard/recruiter/post', label: 'Post a Job', icon: PlusCircle },
  { href: '/dashboard/recruiter/settings', label: 'Settings', icon: Settings },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, clearAuth, hasHydrated } = useAuthStore();
  const navItems = user?.role === 'recruiter' ? RECRUITER_NAV : SEEKER_NAV;
  const handleLogout = async () => {
    await authApi.logout().catch(() => undefined);
    clearAuth();
    router.push('/login');
  };

  return (
    <aside className="hidden md:flex h-full w-60 flex-col border-r border-border bg-background">
      <div className="border-b border-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-foreground">
            {hasHydrated && user ? user.name.slice(0, 2).toUpperCase() : 'JS'}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">
              {hasHydrated ? user?.name ?? 'Guest User' : 'Loading...'}
            </p>
            <p className="truncate text-xs capitalize text-muted-foreground">
              {hasHydrated ? user?.role ?? 'seeker' : '...'}
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const isActive = exact ? pathname === href : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-violet-600/15 text-violet-300'
                  : 'text-muted-foreground hover:bg-muted hover:text-muted-foreground'
              )}
            >
              <Icon className={cn('h-4 w-4 shrink-0', isActive && 'text-violet-400')} />
              {label}
              {isActive && <ChevronRight className="ml-auto h-3.5 w-3.5 text-violet-400" />}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-red-400 transition-all hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
