"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Home, User, X, Facebook, Twitter, Instagram, Clock, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <Link href={href} className="transition-colors text-foreground/80 hover:text-foreground font-medium">
        {children}
    </Link>
);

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

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/projects", label: "Project" },
    { href: "/articles", label: "Articles" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <>
      <div className="sticky top-0 z-50 w-full">
        <div className="bg-primary/10 text-xs text-foreground/80">
          <div className="container flex h-10 items-center justify-between">
              <div className="flex items-center gap-4">
                  <a href="tel:+8801234567890" className="flex items-center gap-2 hover:text-primary">
                      <Phone className="h-4 w-4" />
                      <span>+8801234567890</span>
                  </a>
                  <a href="mailto:info@spaceengineering.com" className="flex items-center gap-2 hover:text-primary">
                      <Mail className="h-4 w-4" />
                      <span>info@spaceengineering.com</span>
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
            <Link href="/" className="flex items-center gap-2 mr-auto">
              <Home className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg font-headline">Spaceengineering</span>
            </Link>
            
            <div className="flex items-center gap-2">
                <nav className="hidden md:flex items-center gap-6 text-sm">
                  {navLinks.map(link => <NavLink key={link.href} href={link.href}>{link.label}</NavLink>)}
                </nav>

                <div className="hidden md:flex items-center gap-2 ml-4">
                    <Button variant="ghost" asChild>
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/signup">Sign Up</Link>
                    </Button>
                    <Button variant="secondary" size="icon" asChild>
                        <Link href="/dashboard">
                            <User className="h-4 w-4" />
                            <span className="sr-only">Dashboard</span>
                        </Link>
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
                                <Home className="h-6 w-6 text-primary" />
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
                            <Button variant="outline" asChild>
                                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>Sign Up</Link>
                            </Button>
                            <Button variant="secondary" asChild>
                                <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>My Dashboard</Link>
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
