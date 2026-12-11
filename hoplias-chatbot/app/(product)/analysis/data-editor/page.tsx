'use client';

import dynamic from 'next/dynamic';

const EditorPage = dynamic(() => import('../../../../src/views/app/analysis/ideogram/editor'), { ssr: false });

export default function Page() {
  return <EditorPage />;
}
