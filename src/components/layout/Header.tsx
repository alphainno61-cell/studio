
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '../icons/Logo';
import TopBar from './TopBar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection, query, orderBy } from 'firebase/firestore';

interface MenuItem {
    id: string;
    name: string;
    url: string;
    order: number;
    // For simplicity, submenus are not supported in this dynamic implementation
}

export default function Header() {
  const pathname = usePathname();
  const firestore = useFirestore();

  const headerDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'header');
  }, [firestore]);

  const { data: headerData } = useDoc(headerDocRef);

  const menuItemsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'menuItems'), orderBy('order'));
  }, [firestore]);

  const { data: menuItems } = useCollection<MenuItem>(menuItemsQuery);

  const logoUrl = headerData?.logoUrl;
  const bookNowText = headerData?.bookNowText || 'Book now';
  const bookNowLink = headerData?.bookNowLink || '/booking';

  const navLinks = menuItems?.map(item => ({
    href: item.url,
    label: item.name,
    // Note: submenus are hardcoded here for demo purposes. A more robust solution
    // would involve modeling this in Firestore as well.
    submenu: item.name.toLowerCase() === 'projects' ? [
        { href: '/projects/construction', label: 'Construction' },
        { href: '/projects/developer', label: 'Developer' },
        { href: '/projects/interior-installation', label: 'Interior Installation' },
        { href: '/projects/landscaping', label: 'Landscaping' },
    ] : item.name.toLowerCase() === 'portfolio' ? [
        { href: '/portfolio/commercial-building', label: 'Commercial Building' },
        { href: '/portfolio/residential-building', label: 'Residential Building' },
        { href: '/portfolio/religious-building', label: 'Religious Building' },
        { href: '/portfolio/interior-design', label: 'Interior Design' },
        { href: '/portfolio/landscaping', label: 'Landscaping' },
    ] : undefined,
  })) || [];

  return (
    <div className="sticky top-0 z-50 w-full">
      <TopBar />
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex md:mr-6">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-8 w-auto" logoUrl={logoUrl} />
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
              {navLinks.map((link) => link.submenu ? (
                <DropdownMenu key={link.href}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className={cn(
                      'transition-colors hover:bg-transparent hover:text-foreground/80 flex items-center gap-1',
                      pathname.startsWith(link.href) ? 'text-foreground' : 'text-foreground/60'
                    )}>
                      {link.label}
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {link.submenu.map((sublink) => (
                      <DropdownMenuItem key={sublink.href} asChild>
                        <Link href={sublink.href}>{sublink.label}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'transition-colors hover:text-foreground/80 px-4 py-2',
                    pathname === link.href ? 'text-foreground' : 'text-foreground/60'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground md:hidden"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                  <Logo className="h-8 w-auto" logoUrl={logoUrl} />
                </Link>
                <div className="mt-6 flex flex-col space-y-2">
                  {navLinks.map((link) => link.submenu ? (
                    <Accordion type="single" collapsible className="w-full" key={link.href}>
                      <AccordionItem value="item-1" className="border-b-0">
                        <AccordionTrigger className={cn(
                          'py-2 font-medium transition-colors hover:no-underline hover:text-foreground/80',
                          pathname.startsWith(link.href) ? 'text-foreground' : 'text-foreground/60'
                        )}>
                          {link.label}
                        </AccordionTrigger>
                        <AccordionContent className="pl-4">
                          <div className="flex flex-col space-y-2">
                            {link.submenu.map((sublink) => (
                               <Link
                                key={sublink.href}
                                href={sublink.href}
                                className={cn(
                                  'transition-colors hover:text-foreground/80',
                                  pathname === sublink.href ? 'text-foreground' : 'text-foreground/60'
                                )}
                              >
                                {sublink.label}
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        'py-2 transition-colors hover:text-foreground/80',
                        pathname === link.href ? 'text-foreground' : 'text-foreground/60'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
            
            <Button asChild>
              <Link href={bookNowLink}>{bookNowText}</Link>
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
