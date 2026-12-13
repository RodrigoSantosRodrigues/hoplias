'use client';

import React, { useEffect, useState } from 'react';
import type { User } from 'next-auth';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { useIntl } from 'react-intl';
import { BookOpen, CircleUser, Dna, Home, List, PenLine, Settings } from 'lucide-react';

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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import iconOrangeBlue from '../public/images/icon-orange-blue.png';
import iconOrangeBlue2 from '../public/images/orangle-blue2.png';
import { clearSession } from '@/src/next/session';
import { changeLocale } from '../src/redux/settings/actions';
import { localeOptions } from '../src/constants/defaultValues';
import { setDirection } from '../src/helpers/Utils';

const analysisItems = [
  { href: '/analysis/editor', label: 'menu.mount-kariotype', icon: CropIcon },
  { href: '/analysis/list-kariotype', label: 'menu.list-kariotype', icon: List },
  { href: '/analysis/data-editor', label: 'menu.build-ideogram', icon: PenLine },
  { href: '/analysis/list-ideogram', label: 'menu.list-ideogram', icon: List },
];

const productItems = [
  { href: '/home', label: 'menu.home-page', icon: Home },
  { href: '/knowledge', label: 'menu.knowledge', icon: BookOpen },
  { href: '/settings', label: 'menu.settings', icon: Settings },
];

function analysisActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`) || pathname.startsWith(`${href}?`);
}

export function AppSidebar({
  user,
  productSession = false,
  isAdministrator = false,
}: {
  user: User | undefined;
  productSession?: boolean;
  isAdministrator?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const intl = useIntl();
  const { setOpenMobile } = useSidebar();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const darkMode = (resolvedTheme || theme) === 'dark';
  const locale = useSelector((state: { settings?: { locale?: string } }) => state.settings?.locale || 'en');
  const [confirmLogout, setConfirmLogout] = useState(false);

  useEffect(() => {
    const next = localeOptions.find((item) => item.id === locale);
    const direction = next?.direction === 'rtl' ? 'rtl' : 'ltr';
    setDirection(direction);
    document.documentElement.setAttribute('dir', direction);
  }, [locale]);
  const text = (id: string, fallback: string) => intl.messages[id] || fallback;

  function logout() {
    clearSession();
    router.replace('/user/login');
  }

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
              <TooltipContent align="end">{text('chrome.new-chat', 'New Chat')}</TooltipContent>
            </Tooltip>
          </div>
        </SidebarMenu>
        <SidebarMenu className="mt-2">
          {productSession && productItems.filter((item) => item.href === '/home').map((item) => {
            const Icon = item.icon;
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={pathname === item.href}>
                  <Link href={item.href} onClick={() => setOpenMobile(false)}>
                    <Icon size={16} />
                    <span>{text(item.label, 'Home')}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
          {productSession && (
            <SidebarMenuItem>
              <SidebarMenuButton isActive={pathname.startsWith('/analysis')}>
                <Dna size={16} />
                <span>{text('menu.analysis', 'Analysis')}</span>
              </SidebarMenuButton>
              <SidebarMenuSub>
                {analysisItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SidebarMenuSubItem key={item.href}>
                      <SidebarMenuSubButton asChild isActive={analysisActive(pathname, item.href)}>
                        <Link href={item.href} onClick={() => setOpenMobile(false)}>
                          <Icon size={16} />
                          <span>{text(item.label, item.label)}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  );
                })}
              </SidebarMenuSub>
            </SidebarMenuItem>
          )}
          {productSession && productItems.filter((item) => item.href !== '/home' && (item.href !== '/settings' || isAdministrator)).map((item) => {
            const Icon = item.icon;
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={pathname === item.href || pathname.startsWith(`${item.href}/`)}>
                  <Link href={item.href} onClick={() => setOpenMobile(false)}>
                    <Icon size={16} />
                    <span>{text(item.label, item.href.slice(1))}</span>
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
                {resolvedTheme === 'dark'
                  ? text('chrome.light-mode', 'Light mode')
                  : text('chrome.dark-mode', 'Dark mode')}
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <select
                aria-label={text('chrome.language', 'Language')}
                className="sidebar-locale box-border flex h-10 w-full items-center rounded-md border-0 bg-background px-2 text-sm text-sidebar-foreground outline-none ring-sidebar-ring focus-visible:ring-2"
                value={locale}
                onChange={(event) => dispatch(changeLocale(event.target.value))}
              >
                {localeOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                type="button"
                className="data-[state=open]:bg-sidebar-accent bg-background h-10"
                onClick={() => setConfirmLogout(true)}
              >
                {text('chrome.logout', 'Logout')}
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild className="data-[state=open]:bg-sidebar-accent bg-background h-10">
                <Link href="/account" onClick={() => setOpenMobile(false)}>
                  <CircleUser size={16} />
                  <span className="truncate">{user.name || user.email}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        ) : (
          user && <SidebarUserNav user={user} />
        )}
        <AlertDialog open={confirmLogout} onOpenChange={setConfirmLogout}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{text('chrome.logout-title', 'Sign out?')}</AlertDialogTitle>
              <AlertDialogDescription>{text('chrome.logout-detail', 'You will leave this session.')}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{text('chrome.cancel', 'Cancel')}</AlertDialogCancel>
              <AlertDialogAction onClick={logout}>{text('chrome.logout-confirm', 'Sign out')}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </SidebarFooter>
    </Sidebar>
  );
}
