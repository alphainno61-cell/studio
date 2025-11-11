
'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
import TopBar from './TopBar';

export function HeaderVisibility() {
  const pathname = usePathname();

  if (pathname.startsWith('/dashboard') || pathname.startsWith('/login') || pathname.startsWith('/signup')) {
    return null;
  }

  return (
    <>
        <TopBar />
        <Header />
    </>
  );
}
