'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Properties' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/articles', label: 'Articles' },
  { href: '/contact', label: 'Contact' },
];

const NavLink = ({ href, label, className }: { href: string; label: string; className?: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className={cn(
      "text-sm font-medium transition-colors hover:text-primary",
      isActive ? "text-primary font-semibold" : "text-muted-foreground",
      className
    )}>
      {label}
    </Link>
  );
};

export default function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <Logo className="h-10 w-auto" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <Button asChild className="hidden md:flex">
            <Link href="/login">Login</Link>
          </Button>

          <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col h-full">
                <div className="border-b pb-4">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
                        <Logo className="h-10 w-auto" />
                    </Link>
                </div>
                <nav className="flex flex-col gap-6 py-6">
                  {navLinks.map((link) => (
                    <NavLink 
                        key={link.href} 
                        {...link} 
                        className="text-lg" 
                        onClick={() => setMenuOpen(false)}
                    />
                  ))}
                </nav>
                <div className="mt-auto border-t pt-6">
                    <Button asChild className="w-full">
                        <Link href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

// Add a new NavLink component for the links
const MobileNavLink = ({ href, label, onNavigate }: { href: string; label: string; onNavigate: () => void }) => {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link href={href} className={cn(
            "text-lg font-medium transition-colors hover:text-primary",
            isActive ? "text-primary" : "text-foreground",
        )} onClick={onNavigate}>
            {label}
        </Link>
    )
}