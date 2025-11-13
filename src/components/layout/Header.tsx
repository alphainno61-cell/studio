
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '../icons/Logo';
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
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export interface HeaderData {
    logoUrl?: string;
    bookNowText?: string;
    bookNowLink?: string;
    menu?: {
        home?: string;
        about?: string;
        projects?: string;
        portfolio?: string;
        articles?: string;
        contact?: string;
        projectsSubMenu?: {
            construction?: string;
            developer?: string;
            interior?: string;
            landscaping?: string;
        };
        portfolioSubMenu?: {
            commercial?: string;
            residential?: string;
            religious?: string;
            interiorDesign?: string;
            landscaping?: string;
        };
    };
}

interface HeaderProps {
    previewData?: HeaderData;
}

const NavMenuItem: React.FC<{ link: any; pathname: string | null }> = ({ link, pathname }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!link.submenu) {
    return (
      <Link
        href={link.href}
        className={cn(
          'transition-colors hover:text-foreground/80 px-4 py-2',
          pathname === link.href ? 'text-foreground' : 'text-foreground/60'
        )}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <div onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
        <DropdownMenuTrigger asChild>
          <div
            className={cn(
              'transition-colors hover:bg-transparent hover:text-foreground/80 flex items-center gap-1 cursor-pointer px-4 py-2 outline-none',
              pathname.startsWith(link.href) ? 'text-foreground' : 'text-foreground/60'
            )}
          >
            {link.label}
            <ChevronDown className="h-4 w-4 inline-block ml-1" />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-56"
          onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}
        >
          {link.submenu.map((sublink: any) => (
            <DropdownMenuItem key={sublink.href} asChild className="cursor-pointer">
              <Link href={sublink.href}>{sublink.label}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </div>
    </DropdownMenu>
  );
};


export default function Header({ previewData }: HeaderProps) {
  const pathname = usePathname();
  const firestore = useFirestore();

  const headerDocRef = useMemoFirebase(() => {
    // Do not fetch if preview data is provided
    if (!firestore || previewData) return null;
    return doc(firestore, 'pages', 'header');
  }, [firestore, previewData]);

  const { data: headerDataFromHook } = useDoc(headerDocRef);
  
  const headerData = previewData || headerDataFromHook;

  const logoUrl = headerData?.logoUrl;
  const bookNowText = headerData?.bookNowText || 'Book now';
  const bookNowLink = headerData?.bookNowLink || '/booking';
  
  const menuLabels = {
    home: headerData?.menu?.home || 'Home',
    about: headerData?.menu?.about || 'About Us',
    projects: headerData?.menu?.projects || 'Projects',
    portfolio: headerData?.menu?.portfolio || 'Portfolio',
    articles: headerData?.menu?.articles || 'Articles',
    contact: headerData?.menu?.contact || 'Contact Us',
    projectsSubMenu: {
      construction: headerData?.menu?.projectsSubMenu?.construction || 'Construction',
      developer: headerData?.menu?.projectsSubMenu?.developer || 'Developer',
      interior: headerData?.menu?.projectsSubMenu?.interior || 'Interior Installation',
      landscaping: headerData?.menu?.projectsSubMenu?.landscaping || 'Landscaping',
    },
    portfolioSubMenu: {
      commercial: headerData?.menu?.portfolioSubMenu?.commercial || 'Commercial Building',
      residential: headerData?.menu?.portfolioSubMenu?.residential || 'Residential Building',
      religious: headerData?.menu?.portfolioSubMenu?.religious || 'Religious Building',
      interiorDesign: headerData?.menu?.portfolioSubMenu?.interiorDesign || 'Interior Design',
      landscaping: headerData?.menu?.portfolioSubMenu?.landscaping || 'Landscaping',
    }
  };

  const navLinks = [
    { href: '/', label: menuLabels.home },
    { href: '/about', label: menuLabels.about },
    {
      href: '/projects',
      label: menuLabels.projects,
      submenu: [
        { href: '/projects/construction', label: menuLabels.projectsSubMenu.construction },
        { href: '/projects/developer', label: menuLabels.projectsSubMenu.developer },
        { href: '/projects/interior-installation', label: menuLabels.projectsSubMenu.interior },
        { href: '/projects/landscaping', label: menuLabels.projectsSubMenu.landscaping },
      ],
    },
    {
      href: '/portfolio',
      label: menuLabels.portfolio,
      submenu: [
        { href: '/portfolio/commercial-building', label: menuLabels.portfolioSubMenu.commercial },
        { href: '/portfolio/residential-building', label: menuLabels.portfolioSubMenu.residential },
        { href: '/portfolio/religious-building', label: menuLabels.portfolioSubMenu.religious },
        { href: '/portfolio/interior-design', label: menuLabels.portfolioSubMenu.interiorDesign },
        { href: '/portfolio/landscaping', label: menuLabels.portfolioSubMenu.landscaping },
      ],
    },
    { href: '/articles', label: menuLabels.articles },
    { href: '/contact', label: menuLabels.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex md:mr-6">
          <Link href="/" className="flex items-center space-x-2">
            <Logo className="h-8 w-auto" logoUrl={logoUrl} />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
             {navLinks.map((link) => (
              <NavMenuItem key={link.href} link={link} pathname={pathname} />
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
  );
}
