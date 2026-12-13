'use client';

import dynamic from 'next/dynamic';

const SpikeClient = dynamic(() => import('./spike-client'), { ssr: false });

export default function SpikePage() {
  return <SpikeClient />;
}
