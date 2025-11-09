'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';

export function HeaderVisibility() {
  const pathname = usePathname();

  if (pathname.startsWith('/dashboard')) {
    return null;
  }

  return <Header />;
}
