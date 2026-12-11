'use client';

import React from 'react';
import type { User } from 'next-auth';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, Home, List, Settings, Shapes } from 'lucide-react';

import { PlusIcon, CropIcon } from '@/components/icons';
import { SidebarHistory } from '@/components/sidebar-history';
import { SidebarUserNav } from '@/components/sidebar-user-nav';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import iconOrangeBlue from '../public/images/icon-orange-blue.png';
import iconOrangeBlue2 from '../public/images/orangle-blue2.png';
import { clearSession } from '@/src/next/session';

const productItems = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/analysis/list-kariotype', label: 'Karyotypes', icon: Shapes },
  { href: '/analysis/list-ideogram', label: 'Ideograms', icon: List },
  { href: '/knowledge', label: 'Knowledge', icon: BookOpen },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function AppSidebar({
  user,
  productSession = false,
}: {
  user: User | undefined;
  productSession?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const darkMode = (resolvedTheme || theme) === 'dark';

  return (
    <Sidebar className="group-data-[side=left]:border-r-0">
      <SidebarHeader>
        <SidebarMenu>
          <div className="flex flex-row justify-between items-center">
            <Link
              href={productSession ? '/chat' : '/'}
              onClick={() => {
                setOpenMobile(false);
              }}
              className="flex flex-row gap-3 items-center"
            >
              <span className="text-lg font-semibold px-2 hover:bg-muted rounded-md cursor-pointer">
                <Image src={darkMode ? iconOrangeBlue : iconOrangeBlue2} alt="Icon hoplias toolkit" style={{ width: '20%' }} />
              </span>
            </Link>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  type="button"
                  className="p-2 h-fit"
                  onClick={() => {
                    setOpenMobile(false);
                    router.push(productSession ? '/chat' : '/');
                    router.refresh();
                  }}
                >
                  <PlusIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent align="end">New Chat</TooltipContent>
            </Tooltip>
          </div>
        </SidebarMenu>
        <SidebarMenu className="mt-2">
          <div className="flex flex-row justify-between">
            <Link
              href="https://toolkit.hoplias.com"
              onClick={() => {
                setOpenMobile(false);
              }}
              rel="noopener noreferrer"
              target="_blank"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted"
            >
              <CropIcon />
              Hoplias Toolkit Alpha
            </Link>
          </div>
          {productSession && productItems.map((item) => {
            const Icon = item.icon;
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={pathname === item.href || pathname.startsWith(`${item.href}/`)}>
                  <Link href={item.href} onClick={() => setOpenMobile(false)}>
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarHistory user={user} />
      </SidebarContent>
      <SidebarFooter>
        {productSession && user ? (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                type="button"
                className="data-[state=open]:bg-sidebar-accent bg-background h-10"
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              >
                {resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                type="button"
                className="data-[state=open]:bg-sidebar-accent bg-background h-10"
                onClick={() => {
                  clearSession();
                  router.replace('/user/login');
                }}
              >
                <span className="truncate">{user.name || user.email}</span>
                <span className="ml-auto text-xs text-muted-foreground">Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        ) : (
          user && <SidebarUserNav user={user} />
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
