'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import AnalysisList from '../../../../src/next/analysis-list';

function Details() {
  const params = useSearchParams();
  return <AnalysisList kind="kariotype" recordId={params.get('e')} />;
}

export default function Page() {
  return <Suspense fallback={null}><Details /></Suspense>;
}
