'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import StepHint from '../../../../src/next/step-hint';

const EditorPage = dynamic(() => import('../../../../src/views/app/analysis/kariotype/editor'), { ssr: false });

export default function Page() {
  return (
    <Suspense fallback={null}>
      <StepHint />
      <EditorPage />
    </Suspense>
  );
}
