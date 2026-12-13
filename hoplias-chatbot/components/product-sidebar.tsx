'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  BookOpen,
  Home,
  List,
  MessageCircle,
  PlusIcon,
  Settings,
  Shapes,
} from 'lucide-react';
import { SidebarHistory } from '@/components/sidebar-history';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import iconOrangeBlue from '../public/images/icon-orange-blue.png';
import iconOrangeBlue2 from '../public/images/orangle-blue2.png';
import { clearSession, readUser } from '@/src/next/session';

const links = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/analysis/list-kariotype', label: 'Karyotypes', icon: Shapes },
  { href: '/analysis/list-ideogram', label: 'Ideograms', icon: List },
  { href: '/knowledge', label: 'Knowledge', icon: BookOpen },
  { href: '/settings', label: 'Settings', icon: Settings },
  { href: '/chat', label: 'Chat', icon: MessageCircle },
];

export function ProductSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const user = readUser();
  const email = user?.data?.email || user?.data?.name || 'Hoplias';

  return (
    <Sidebar className="group-data-[side=left]:border-r-0">
      <SidebarHeader>
        <SidebarMenu>
          <div className="flex flex-row justify-between items-center">
            <Link
              href="/home"
              onClick={() => setOpenMobile(false)}
              className="flex flex-row gap-3 items-center"
            >
              <span className="text-lg font-semibold px-2 hover:bg-muted rounded-md cursor-pointer">
                <Image
                  src={theme === 'dark' ? iconOrangeBlue : iconOrangeBlue2}
                  alt="Icon hoplias toolkit"
                  style={{ width: '20%' }}
                />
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
                    router.push('/chat');
                    router.refresh();
                  }}
                >
                  <PlusIcon size={16} />
                </Button>
              </TooltipTrigger>
              <TooltipContent align="end">New Chat</TooltipContent>
            </Tooltip>
          </div>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Hoplias</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || (item.href === '/chat' && pathname.startsWith('/chat'));
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={active}>
                      <Link href={item.href} onClick={() => setOpenMobile(false)}>
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarHistory
          user={{
            id: String(user?.data?.id || 'api-user'),
            email,
            type: 'regular',
          }}
        />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              type="button"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            >
              {resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              type="button"
              onClick={() => {
                clearSession();
                router.replace('/user/login');
              }}
            >
              <span className="truncate">{user?.data?.name || email}</span>
              <span className="ml-auto text-xs text-muted-foreground">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
