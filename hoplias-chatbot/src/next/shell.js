'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AppSidebar } from '@/components/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { SidebarToggle } from '@/components/sidebar-toggle';
import { DataStreamProvider } from '@/components/data-stream-provider';
import { useIntl } from 'react-intl';
import { readUser } from './session';
import { getMe } from '../services/user-service';

export default function Shell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const intl = useIntl();
  const [ready, setReady] = useState(false);
  const [isAdministrator, setIsAdministrator] = useState(false);
  const user = ready ? readUser() : null;
  const isChat = pathname === '/chat' || pathname.startsWith('/chat/');

  useEffect(() => {
    const current = readUser();
    if (!current || !current.token) {
      router.replace('/user/login');
      return;
    }
    setReady(true);
    getMe()
      .then((response) => response.data?.data || response.data)
      .then((profile) => setIsAdministrator(Boolean(profile?.is_administrator)))
      .catch(() => setIsAdministrator(false));
  }, [router, pathname]);

  if (!ready) return null;

  return (
    <DataStreamProvider>
      <SidebarProvider defaultOpen>
        <AppSidebar
          productSession
          isAdministrator={isAdministrator}
          user={{
            id: String(user?.data?.id || 'api-user'),
            email: user?.data?.email || user?.data?.name || 'Hoplias',
            name: user?.data?.name || '',
            type: 'regular',
          }}
        />
        <SidebarInset>
          {!isChat && (
            <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background px-3 py-2">
              <SidebarToggle />
              <span className="text-sm font-medium">{intl.messages['chrome.brand'] || 'Hoplias-toolkit'}</span>
            </header>
          )}
          <div className={isChat ? 'min-h-dvh bg-background' : 'page bg-background text-foreground'}>
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </DataStreamProvider>
  );
}
