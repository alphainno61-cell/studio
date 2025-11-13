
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
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Building,
  Users,
  FileText,
  Settings,
  LogOut,
  Newspaper,
  Book,
  Briefcase,
  Phone,
  Home,
  Info,
} from 'lucide-react';
import { Logo } from '@/components/icons/Logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useUser } from '@/firebase';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  React.useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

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
            
            <p className="text-xs font-semibold text-muted-foreground px-2 pt-2 pb-1">Content</p>

            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/dashboard/content')}
              >
                <Link href="/dashboard/content">
                  <Home />
                  <span>Global Content</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/dashboard/homepage'}>
                    <Link href="/dashboard/homepage">
                        <Newspaper />
                        <span>Homepage</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/dashboard/about'}>
                    <Link href="#">
                        <Info />
                        <span>About Us</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/projects')}>
                    <Link href="#">
                        <Briefcase />
                        <span>Projects</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>

            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/portfolio')}>
                    <Link href="/dashboard/portfolio/content">
                        <Book />
                        <span>Portfolio</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>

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

            <p className="text-xs font-semibold text-muted-foreground px-2 pt-4 pb-1">Management</p>
            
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
