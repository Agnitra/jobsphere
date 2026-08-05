'use client';

import Button from '@/components/ui/Button';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/15 border border-red-500/20">
        <AlertCircle className="h-8 w-8 text-red-400" />
      </div>
      <h1 className="text-2xl font-bold text-foreground">Something went wrong</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        {error.message || 'An unexpected error occurred. Please try again.'}
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-xs text-slate-600">Error ID: {error.digest}</p>
      )}
      <Button
        className="mt-8"
        onClick={reset}
        leftIcon={<RefreshCw className="h-4 w-4" />}
      >
        Try Again
      </Button>
    </div>
  );
}
