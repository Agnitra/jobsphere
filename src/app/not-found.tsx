import Link from 'next/link';
import { Briefcase, Home, Search } from 'lucide-react';
import { buttonVariants } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      {/* Error number */}
      <div className="relative mb-8">
        <span className="text-[120px] font-black leading-none text-slate-800 select-none">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 shadow-2xl shadow-violet-500/30">
            <Briefcase className="h-8 w-8 text-foreground" />
          </div>
        </div>
      </div>

      <h1 className="text-3xl font-bold text-foreground">Page Not Found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you
        back on track.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
        <Link href="/" className={buttonVariants()}>
          <Home className="h-4 w-4 mr-2" />
          Go Home
        </Link>
        <Link href="/jobs" className={buttonVariants({ variant: 'outline' })}>
          <Search className="h-4 w-4 mr-2" />
          Browse Jobs
        </Link>
      </div>
    </div>
  );
}
