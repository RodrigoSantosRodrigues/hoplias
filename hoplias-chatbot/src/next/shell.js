'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppSidebar } from '@/components/app-sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { SidebarToggle } from '@/components/sidebar-toggle';
import { DataStreamProvider } from '@/components/data-stream-provider';
import { clearSession, readUser } from './session';
import { changeLocale } from '../redux/settings/actions';
import { localeOptions } from '../constants/defaultValues';

export default function Shell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const locale = useSelector((state) => state.settings.locale);
  const [ready, setReady] = useState(false);
  const user = ready ? readUser() : null;
  const isChat = pathname === '/chat' || pathname.startsWith('/chat/');

  useEffect(() => {
    const current = readUser();
    if (!current || !current.token) {
      router.replace('/user/login');
      return;
    }
    setReady(true);
  }, [router, pathname]);

  if (!ready) return null;

  return (
    <DataStreamProvider>
      <SidebarProvider defaultOpen>
        <AppSidebar
          productSession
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
              <span className="text-sm font-medium">Hoplias</span>
              <div className="ml-auto flex items-center gap-2">
                <select
                  aria-label="Language"
                  className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                  value={locale}
                  onChange={(event) => dispatch(changeLocale(event.target.value))}
                >
                  {localeOptions.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
                <span className="hidden text-sm text-muted-foreground md:inline">
                  {user?.data?.name || ''}
                </span>
                <button
                  type="button"
                  className="h-9 rounded-md px-3 text-sm hover:bg-accent"
                  onClick={() => {
                    clearSession();
                    router.replace('/user/login');
                  }}
                >
                  Logout
                </button>
              </div>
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
