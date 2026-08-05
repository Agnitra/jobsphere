'use client';

import { useSavedJobsStore } from '@/store/ui.store';
import { useAuthStore } from '@/store/auth.store';
import { useToastStore } from '@/store/ui.store';
import { useToggleSaveJob } from '@/lib/hooks/useApplications';
import { cn } from '@/lib/utils';
import { Bookmark } from 'lucide-react';

interface SaveJobButtonProps {
  jobId: string;
  className?: string;
}

export default function SaveJobButton({ jobId, className }: SaveJobButtonProps) {
  const { isAuthenticated } = useAuthStore();
  const { isSaved } = useSavedJobsStore();
  const { addToast } = useToastStore();
  const toggleSaveJob = useToggleSaveJob();
  const saved = isSaved(jobId);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      addToast({ type: 'info', message: 'Sign in to save jobs.' });
      return;
    }

    toggleSaveJob.mutate(jobId);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={toggleSaveJob.isPending}
      aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
      className={cn(
        'rounded-lg p-2 transition-all duration-200',
        toggleSaveJob.isPending && 'cursor-wait opacity-70',
        saved
          ? 'text-violet-400 bg-violet-500/15 hover:bg-violet-500/25'
          : 'text-muted hover:text-violet-400 hover:bg-violet-500/10',
        className
      )}
    >
      <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
    </button>
  );
}
