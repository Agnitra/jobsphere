'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '@/store/auth.store';
import { useToastStore } from '@/store/ui.store';
import { authApi } from '@/lib/api/auth';
import { cn, getInitials } from '@/lib/utils';
<<<<<<< HEAD
import { Menu, X, ChevronDown, LogOut, LayoutDashboard } from 'lucide-react';
import Button from '@/components/ui/Button';
=======
import { Briefcase, Menu, X, ChevronDown, LogOut, LayoutDashboard } from 'lucide-react';
import Button, { buttonVariants } from '@/components/ui/Button';
>>>>>>> 5ed0a20caeed8719b5b441aed02293a4336474ad
import { ThemeToggle } from '@/components/ui/theme-toggle';
import Logo from '@/components/common/Logo';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/jobs', label: 'Browse Jobs' },
  { href: '/companies', label: 'Companies' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const { isAuthenticated, user, clearAuth, hasHydrated } = useAuthStore();
  const { addToast } = useToastStore();
  const router = useRouter();
  const pathname = usePathname();
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close drawer on Escape key down
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await authApi.logout().catch(() => undefined);
    clearAuth();
    setProfileOpen(false);
    setMobileOpen(false);
    addToast({ type: 'success', message: 'You have been signed out.' });
    router.push('/login');
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl shadow-sm'
          : 'bg-transparent py-2'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* LEFT: Logo & Main Navigation */}
          <div className="flex items-center gap-8">
            <Logo size="md" />

            <nav className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-primary" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* RIGHT: Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            
            {!hasHydrated ? (
              <div className="h-10 w-32 animate-pulse rounded-xl bg-muted" />
            ) : isAuthenticated && user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                  className="flex items-center gap-2.5 rounded-xl border border-border/50 bg-card px-3 py-2 text-sm shadow-sm transition-all hover:bg-muted"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                    {getInitials(user.name)}
                  </div>
                  <span className="font-medium text-foreground">{user.name.split(' ')[0]}</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 text-muted-foreground transition-transform',
                      profileOpen && 'rotate-180'
                    )}
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border/50 bg-card py-1 shadow-md animate-in fade-in zoom-in-95">
                    <div className="border-b border-border/50 px-4 py-2.5">
                      <p className="text-sm font-medium text-foreground">{user.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <Link
                      href={`/dashboard/${user.role}`}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      onClick={() => setProfileOpen(false)}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 transition-colors hover:bg-red-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-2">
                <Link
                  href="/login"
                  className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'font-semibold text-muted-foreground hover:text-foreground' })}
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className={buttonVariants({ size: 'sm', className: 'font-semibold shadow-sm hover:-translate-y-0.5 transition-transform' })}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            className="rounded-lg p-2 text-muted-foreground transition-all hover:bg-muted hover:text-foreground md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* MOBILE DRAWER/SHEET */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true">
            {/* Backdrop Overlay */}
            <div
              className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300 ease-out"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide-over Content */}
            <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-card p-6 shadow-2xl border-l border-border/50 animate-in slide-in-from-right-5 duration-300">
              <div className="flex items-center justify-between border-b border-border/50 pb-4 mb-4">
                <Logo size="sm" onClick={() => setMobileOpen(false)} />
                <button
                  type="button"
                  className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Theme Settings row inside mobile nav */}
              <div className="mb-4 flex items-center justify-between rounded-xl bg-muted/40 p-3">
                <span className="text-sm font-medium text-muted-foreground">Appearance</span>
                <ThemeToggle />
              </div>

              {/* Navigation links */}
              <div className="flex flex-col gap-1 flex-1">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all',
                        isActive
                          ? 'bg-primary/10 text-primary font-semibold'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              {/* Action buttons (Sign in / Dashboard / Logout) */}
              <div className="mt-auto border-t border-border/50 pt-4 flex flex-col gap-2">
                {!hasHydrated ? (
                  <div className="h-10 animate-pulse rounded-xl bg-muted" />
                ) : isAuthenticated && user ? (
                  <>
                    <div className="mb-2 px-2 flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                        {getInitials(user.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-foreground">{user.name}</p>
                        <p className="truncate text-[10px] text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <Link
                      href={`/dashboard/${user.role}`}
                      onClick={() => setMobileOpen(false)}
                      className={buttonVariants({ variant: 'secondary', size: 'sm', className: 'w-full justify-center' })}
                    >
                      Dashboard
                    </Link>
                    <Button variant="danger" size="sm" onClick={handleLogout} className="w-full justify-center">
                      Sign out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className={buttonVariants({ variant: 'ghost', size: 'sm', className: 'w-full justify-center font-semibold text-muted-foreground hover:text-foreground hover:bg-muted' })}
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileOpen(false)}
                      className={buttonVariants({ size: 'sm', className: 'w-full justify-center shadow-sm' })}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
