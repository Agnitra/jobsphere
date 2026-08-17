'use client';

import { useSyncExternalStore } from 'react';
import { formatDate, formatRelativeTime } from '@/lib/utils';

interface RelativeTimeProps {
  date?: string | null;
  className?: string;
}

const emptySubscribe = () => () => undefined;

export default function RelativeTime({ date, className }: RelativeTimeProps) {
  const isHydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!date) {
    return <span className={className}>Recently posted</span>;
  }

  return (
    <span className={className}>
      {isHydrated ? formatRelativeTime(date) : formatDate(date)}
    </span>
  );
}
