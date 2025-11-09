
'use client';

import { usePathname } from 'next/navigation';
import Footer from './Footer';

export function FooterVisibility() {
  const pathname = usePathname();

  if (pathname.startsWith('/dashboard')) {
    return null;
  }

  return <Footer />;
}
