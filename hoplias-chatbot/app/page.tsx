'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function IndexPage() {
  const router = useRouter();
  useEffect(() => {
    const raw = window.localStorage.getItem('data_user');
    router.replace(raw ? '/home' : '/user/login');
  }, [router]);
  return null;
}
