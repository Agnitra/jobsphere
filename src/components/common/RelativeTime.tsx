'use client';

import { useSyncExternalStore } from 'react';
import { formatDate, timeAgo } from '@/lib/utils';

interface RelativeTimeProps {
  date: string;
  className?: string;
}

const emptySubscribe = () => () => undefined;

export default function RelativeTime({ date, className }: RelativeTimeProps) {
  const isHydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);

  return <span className={className}>{isHydrated ? timeAgo(date) : formatDate(date)}</span>;
}
