'use client';

import { use } from 'react';
import ChatView from '@/src/next/chat-view';

export default function Page(props: { params: Promise<{ id: string }> }) {
  const params = use(props.params);
  return <ChatView chatId={params.id} />;
}
