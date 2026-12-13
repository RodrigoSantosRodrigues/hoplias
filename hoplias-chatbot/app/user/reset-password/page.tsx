'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import AuthForm from '../../../src/next/auth-form';

function ResetForm() {
  const params = useSearchParams();
  return <AuthForm mode="reset" initialCode={params.get('code') || ''} />;
}

export default function ResetPage() {
  return (
    <Suspense fallback={null}>
      <ResetForm />
    </Suspense>
  );
}
