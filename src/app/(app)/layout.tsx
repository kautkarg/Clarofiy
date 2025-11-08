
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  Briefcase,
  Building2,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  SlidersHorizontal,
  User,
  Loader2,
} from 'lucide-react';
import ClarofiyLogo from '@/components/clarofiy-logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/favorites', label: 'Favorites', icon: Heart },
  { href: '/admin', label: 'Properties', icon: Building2 },
  { href: '/listings', label: 'My Properties', icon: SlidersHorizontal },
  { href: '/services', label: 'Marketplace', icon: Briefcase },
];

const bottomNavItems = [
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loadingLink, setLoadingLink] = React.useState<string | null>(null);

  const handleLinkClick = (href: string) => {
    if (pathname !== href) {
      setLoadingLink(href);
    }
  };

  React.useEffect(() => {
    setLoadingLink(null);
  }, [pathname]);

  const MainNav = ({ inSheet = false }: { inSheet?: boolean }) => {
    const navClass = inSheet ? 'grid items-start px-2 text-sm font-medium' : 'grid items-start px-2 text-sm font-medium lg:px-4';
    return (
      <nav className={navClass}>
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            onClick={() => handleLinkClick(href)}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
              pathname === href && 'bg-muted text-primary'
            )}
          >
            {loadingLink === href ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Icon className="h-4 w-4" />
            )}
            {label}
          </Link>
        ))}
      </nav>
    );
  };

  const BottomNav = ({ inSheet = false }: { inSheet?: boolean }) => {
    const navClass = inSheet ? 'grid items-start px-2 text-sm font-medium' : 'grid items-start px-2 text-sm font-medium lg:px-4';
     return (
       <div className={cn('mt-auto', inSheet ? 'p-4 border-t' : 'p-4')}>
        <nav className={navClass}>
          {bottomNavItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              onClick={() => handleLinkClick(href)}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                pathname === href && 'bg-muted text-primary'
              )}
            >
              {loadingLink === href ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Icon className="h-4 w-4" />
              )}
              {label}
            </Link>
          ))}
          <Link
            href="/"
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            {loadingLink === '/' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            Logout
          </Link>
        </nav>
      </div>
     )
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card md:block">
        <div className="flex h-full max-h-screen flex-col">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6 shrink-0">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
              <ClarofiyLogo className="h-6 w-auto text-xl" />
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <MainNav />
          </div>
          <BottomNav />
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <div className="flex h-14 items-center border-b px-4 shrink-0">
                <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                  <ClarofiyLogo className="h-6 w-auto text-xl" />
                </Link>
              </div>
              <div className="flex-1 overflow-y-auto py-2">
                <MainNav inSheet={true} />
              </div>
              <BottomNav inSheet={true} />
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1" />
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                    alt="User"
                  />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings">Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/">Logout</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
