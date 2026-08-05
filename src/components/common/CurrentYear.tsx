'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => undefined;

export default function CurrentYear() {
  const isHydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);

  return <>{isHydrated ? new Date().getFullYear() : '----'}</>;
}
