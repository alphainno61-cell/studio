"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Home, X, Facebook, Twitter, Instagram, Clock, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/icons/Logo";

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <Link href={href} className="transition-colors text-foreground/80 hover:text-foreground font-medium">
        {children}
    </Link>
);

const NavItem = ({ link, closeMobileMenu }: { link: NavLinkItem, closeMobileMenu: () => void }) => {
  if (link.subLinks) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="px-3 py-2 flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-transparent">
            {link.label}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {link.subLinks.map(subLink => (
            <DropdownMenuItem key={subLink.href} asChild>
              <Link href={subLink.href}>{subLink.label}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return <NavLink href={link.href}>{link.label}</NavLink>;
}


function SocialLinks() {
  return (
    <div className="flex items-center gap-1">
      <Button variant="ghost" size="icon" asChild className="h-8 w-8">
        <a href="#" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
      </Button>
      <Button variant="ghost" size="icon" asChild className="h-8 w-8">
        <a href="#" aria-label="Twitter"><Twitter className="h-4 w-4" /></a>
      </Button>
      <Button variant="ghost" size="icon" asChild className="h-8 w-8">
        <a href="#" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
      </Button>
    </div>
  );
}

type NavLinkItem = {
  href: string;
  label: string;
  subLinks?: { href: string; label: string }[];
};

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks: NavLinkItem[] = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { 
      href: "/portfolio", 
      label: "Portfolio",
      subLinks: [
        { href: "/portfolio/commercial", label: "Commercial Building" },
        { href: "/portfolio/residential", label: "Residential Building" },
        { href: "/portfolio/hotel", label: "Hotel & Resort" },
        { href: "/portfolio/interior", label: "Interior Design" },
        { href: "/portfolio/landscaping", label: "Landscaping" },
      ]
    },
    { 
      href: "/projects", 
      label: "Project",
      subLinks: [
        { href: "/projects/construction", label: "Construction" },
        { href: "/projects/developer", label: "Developer" },
        { href: "/projects/interior-installation", label: "Interior installation" },
        { href: "/projects/flat-for-sale", label: "Flat for sale" },
      ]
    },
    { href: "/articles", label: "Articles" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <>
      <div className="sticky top-0 z-50 w-full">
        <div className="bg-primary/10 text-xs text-foreground/80">
          <div className="container flex h-10 items-center justify-between">
              <div className="flex items-center gap-4">
                  <a href="tel:+8801521248366" className="flex items-center gap-2 hover:text-primary">
                      <Phone className="h-4 w-4" />
                      <span>+8801521248366</span>
                  </a>
                  <a href="mailto:infospaceing@gmail.com" className="flex items-center gap-2 hover:text-primary">
                      <Mail className="h-4 w-4" />
                      <span>infospaceing@gmail.com</span>
                  </a>
              </div>
              <div className="flex items-center gap-4">
                  <div className="hidden md:flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>Office Time: Sun - Thu, 10AM - 6PM</span>
                  </div>
                 <div className="flex items-center gap-2">
                  <span>Follow Us:</span>
                  <SocialLinks />
                 </div>
              </div>
          </div>
        </div>
        <header className="w-full border-b border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center">
            <Link href="/" className="flex items-center gap-2 mr-4">
              <Logo className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg font-headline">Spaceengineering</span>
            </Link>
            
            <div className="flex items-center gap-2 ml-auto">
                <nav className="hidden md:flex items-center gap-2 text-sm">
                  {navLinks.map(link => <NavItem key={link.href} link={link} closeMobileMenu={() => setIsMobileMenuOpen(false)} />)}
                </nav>

                <div className="hidden md:flex items-center gap-2 ml-4">
                    <Button asChild>
                        <Link href="/booking">Booking Now</Link>
                    </Button>
                </div>
                
                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="md:hidden">
                      <Menu className="h-5 w-5" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <div className="flex flex-col h-full">
                        <div className="flex items-center justify-between pb-4 border-b">
                            <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                                <Logo className="h-8 w-8 text-primary" />
                                <span className="font-bold text-lg font-headline">Spaceengineering</span>
                            </Link>
                        </div>
                        <nav className="flex flex-col gap-4 py-6">
                            {navLinks.map(link => (
                                <Link key={link.href} href={link.href} className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-auto border-t pt-6 flex flex-col gap-2">
                            <Button asChild>
                                <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)}>Booking Now</Link>
                            </Button>
                        </div>
                    </div>
                  </SheetContent>
                </Sheet>
            </div>
          </div>
        </header>
      </div>
    </>
  );
}
