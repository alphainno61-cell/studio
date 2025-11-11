
'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Building,
  Users,
  FileText,
  Settings,
  LogOut,
  Newspaper,
  Info,
  Book,
  Briefcase,
  Phone,
  ChevronDown,
  Globe,
  Navigation,
} from 'lucide-react';
import { Logo } from '@/components/icons/Logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [isHomepageOpen, setIsHomepageOpen] = React.useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = React.useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = React.useState(false);

  React.useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  React.useEffect(() => {
    if (pathname.startsWith('/dashboard/content')) {
      setIsHomepageOpen(true);
    }
    if (pathname.startsWith('/dashboard/projects')) {
      setIsProjectsOpen(true);
    }
    if (pathname.startsWith('/dashboard/portfolio')) {
      setIsPortfolioOpen(true);
    }
  }, [pathname]);

  const handleLogout = () => {
    // In a real app, you'd call your Firebase logout function here
    localStorage.removeItem('isLoggedIn'); // This is temporary
    router.push('/login');
  };

  if (isUserLoading || !user) {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Loading...</p>
        </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-auto" />
          </div>
        </SidebarHeader>
        <SidebarContent className="p-0">
          <SidebarMenu className="space-y-1 p-2">
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/dashboard'}
              >
                <Link href="/dashboard">
                  <LayoutDashboard />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <Collapsible open={isHomepageOpen} onOpenChange={setIsHomepageOpen} className="w-full">
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton isActive={pathname.startsWith('/dashboard/content')} className="w-full">
                    <Newspaper />
                    <span>Homepage</span>
                    <ChevronDown className={cn("ml-auto h-4 w-4 shrink-0 transition-transform", isHomepageOpen && "rotate-180")} />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
              </SidebarMenuItem>
              <CollapsibleContent asChild>
                <SidebarMenuSub>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/content'}>
                      <Link href="/dashboard/content">Header & Top Bar</Link>
                    </SidebarMenuSubButton>
                  </li>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
            
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/dashboard/content/about'}>
                    <Link href="#">
                        <Info />
                        <span>About Us</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>

            <Collapsible open={isProjectsOpen} onOpenChange={setIsProjectsOpen} className="w-full">
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton isActive={pathname.startsWith('/dashboard/projects')} className="w-full">
                    <Briefcase />
                    <span>Projects</span>
                    <ChevronDown className={cn("ml-auto h-4 w-4 shrink-0 transition-transform", isProjectsOpen && "rotate-180")} />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
              </SidebarMenuItem>
              <CollapsibleContent asChild>
                <SidebarMenuSub>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/projects/construction'}>
                      <Link href="/projects/construction">Construction</Link>
                    </SidebarMenuSubButton>
                  </li>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/projects/developer'}>
                      <Link href="/projects/developer">Developer</Link>
                    </SidebarMenuSubButton>
                  </li>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/projects/interior-installation'}>
                      <Link href="/projects/interior-installation">Interior Installation</Link>
                    </SidebarMenuSubButton>
                  </li>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/projects/landscaping'}>
                      <Link href="/projects/landscaping">Landscaping</Link>
                    </SidebarMenuSubButton>
                  </li>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible open={isPortfolioOpen} onOpenChange={setIsPortfolioOpen} className="w-full">
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton isActive={pathname.startsWith('/dashboard/portfolio')} className="w-full">
                    <Book />
                    <span>Portfolio</span>
                    <ChevronDown className={cn("ml-auto h-4 w-4 shrink-0 transition-transform", isPortfolioOpen && "rotate-180")} />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
              </SidebarMenuItem>
              <CollapsibleContent asChild>
                <SidebarMenuSub>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/portfolio/commercial-building'}>
                      <Link href="#">Commercial Building</Link>
                    </SidebarMenuSubButton>
                  </li>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/portfolio/residential-building'}>
                      <Link href="#">Residential Building</Link>
                    </SidebarMenuSubButton>
                  </li>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/portfolio/religious-building'}>
                      <Link href="#">Religious Building</Link>
                    </SidebarMenuSubButton>
                  </li>
                   <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/portfolio/interior-design'}>
                      <Link href="#">Interior Design</Link>
                    </SidebarMenuSubButton>
                  </li>
                  <li>
                    <SidebarMenuSubButton asChild isActive={pathname === '/dashboard/portfolio/landscaping'}>
                      <Link href="#">Landscaping</Link>
                    </SidebarMenuSubButton>
                  </li>
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>

            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/dashboard/articles')}
              >
                <Link href="#">
                  <FileText />
                  <span>Articles</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/contact')}>
                    <Link href="#">
                        <Phone />
                        <span>Contact Us</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/dashboard/properties')}
              >
                <Link href="#">
                  <Building />
                  <span>Properties</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/dashboard/agents')}
              >
                <Link href="#">
                  <Users />
                  <span>Agents</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/dashboard/settings')}
              >
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Button variant="default" className='w-full justify-start gap-2 p-2 h-8 text-sm' onClick={handleLogout}>
                    <LogOut />
                    <span className="group-data-[collapsible=icon]:hidden">
                    Logout
                    </span>
                </Button>
            </SidebarMenuItem>
          </SidebarMenu>
          <div className="flex items-center gap-2 border-t border-sidebar-border pt-2 mt-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.photoURL ?? "https://i.pravatar.cc/150?u=admin"} />
              <AvatarFallback>{user.email?.[0].toUpperCase() ?? 'A'}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm group-data-[collapsible=icon]:hidden">
              <span className="font-semibold text-sidebar-foreground">
                {user.displayName ?? 'Admin User'}
              </span>
              <span className="text-xs text-sidebar-foreground/70">
                {user.email ?? 'admin@example.com'}
              </span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background px-4">
          <div className="md:hidden">
            <SidebarTrigger />
          </div>
          <div className='hidden md:block'>
            <h2 className='font-semibold'>Page Management</h2>
          </div>
          <div>
            {/* Future header content */}
          </div>
        </header>
        <main className="flex-1 overflow-auto">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
