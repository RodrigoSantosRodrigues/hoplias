'use client';

import React, { useEffect } from 'react';
import NextLink from 'next/link';
import {
  usePathname,
  useRouter,
  useSearchParams as useNextSearchParams,
  useParams as useNextParams,
} from 'next/navigation';

export function rewriteAppPath(to) {
  if (typeof to !== 'string') return '/home';
  if (to.startsWith('/app/analysis')) return to.replace('/app/analysis', '/analysis');
  if (to.startsWith('/app/home-page')) return '/home';
  if (to.startsWith('/app/knowledge')) return to.replace('/app/knowledge', '/knowledge');
  if (to.startsWith('/app/settings')) return to.replace('/app/settings', '/settings');
  if (to === '/app' || to === '/app/') return '/home';
  return to;
}

export function useNavigate() {
  const router = useRouter();
  return (to, options) => {
    if (typeof to === 'number') {
      router.back();
      return;
    }
    const href = rewriteAppPath(String(to));
    if (options && options.replace) router.replace(href);
    else router.push(href);
  };
}

export function useLocation() {
  const pathname = usePathname() || '/';
  const searchParams = useNextSearchParams();
  const search = searchParams && searchParams.toString() ? `?${searchParams.toString()}` : '';
  return { pathname, search, hash: '', state: null, key: 'next' };
}

export function useParams() {
  return useNextParams() || {};
}

export function useSearchParams() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useNextSearchParams();
  const setParams = (next) => {
    const usp = new URLSearchParams(params ? params.toString() : '');
    Object.entries(next || {}).forEach(([key, value]) => {
      if (value == null) usp.delete(key);
      else usp.set(key, String(value));
    });
    const query = usp.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };
  return [params || new URLSearchParams(), setParams];
}

function classFrom(className, isActive) {
  if (typeof className === 'function') return className({ isActive });
  return className;
}

export function Link({ to, href, children, className, ...rest }) {
  const dest = rewriteAppPath(to || href || '/');
  return (
    <NextLink href={dest} className={classFrom(className, false)} {...rest}>
      {children}
    </NextLink>
  );
}

export function NavLink({ to, children, className, ...rest }) {
  const pathname = usePathname();
  const dest = rewriteAppPath(to || '/');
  const isActive = pathname === dest.split('?')[0];
  return (
    <NextLink href={dest} className={classFrom(className, isActive)} {...rest}>
      {children}
    </NextLink>
  );
}

export function Navigate({ to, replace }) {
  const router = useRouter();
  useEffect(() => {
    const dest = rewriteAppPath(to);
    if (replace) router.replace(dest);
    else router.push(dest);
  }, [to, replace, router]);
  return null;
}

export function useHref(to) {
  return rewriteAppPath(to);
}

export function BrowserRouter({ children }) {
  return <>{children}</>;
}

export function MemoryRouter({ children }) {
  return <>{children}</>;
}

export function Routes({ children }) {
  return <>{children}</>;
}

export function Route() {
  return null;
}

export function withRouter(Component) {
  return function WithRouter(props) {
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();
    return (
      <Component
        {...props}
        location={location}
        navigate={navigate}
        params={params}
        history={{ push: navigate, location }}
        match={{ params, url: location.pathname }}
      />
    );
  };
}
