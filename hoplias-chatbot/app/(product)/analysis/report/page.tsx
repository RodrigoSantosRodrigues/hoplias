'use client';

import dynamic from 'next/dynamic';

const ReportPage = dynamic(() => import('../../../../src/views/app/analysis/report/details'), { ssr: false });

export default function Page() {
  return <ReportPage />;
}
