'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';

const EditorPage = dynamic(() => import('../../../../src/views/app/analysis/ideogram/editor'), { ssr: false });

function Editor() {
  const params = useSearchParams();
  const id = params.get('e') || '';
  return <EditorPage key={id || 'new'} queryId={id} />;
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Editor />
    </Suspense>
  );
}
