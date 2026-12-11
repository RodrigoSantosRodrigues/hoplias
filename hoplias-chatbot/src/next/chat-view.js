'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Chat } from '@/components/chat';
import { DataStreamHandler } from '@/components/data-stream-handler';
import { DEFAULT_CHAT_MODEL } from '@/lib/ai/models';
import { generateUUID } from '@/lib/utils';
import { bearerToken, readUser } from './session';

function sessionFromUser() {
  const user = readUser();
  return {
    user: {
      id: String(user?.data?.id || 'api-user'),
      email: user?.data?.email || user?.data?.name || 'Hoplias',
      name: user?.data?.name || '',
      type: 'regular',
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}

export default function ChatView({ chatId }) {
  const router = useRouter();
  const generatedId = useMemo(() => generateUUID(), []);
  const id = chatId || generatedId;
  const [messages, setMessages] = useState(chatId ? null : []);

  useEffect(() => {
    if (!chatId) return undefined;
    let active = true;
    fetch(`/api/chat?id=${encodeURIComponent(chatId)}`, {
      headers: { Authorization: `Bearer ${bearerToken()}` },
    })
      .then((response) => (response.ok ? response.json() : { messages: [] }))
      .then((payload) => {
        if (active) setMessages(payload.messages || []);
      })
      .catch(() => {
        if (active) setMessages([]);
      });
    return () => {
      active = false;
    };
  }, [chatId]);

  useEffect(() => {
    const user = readUser();
    if (!user || !user.token) router.replace('/user/login');
  }, [router]);

  if (messages == null) {
    return <div className="p-6 text-sm text-muted-foreground">Loading chat...</div>;
  }

  return (
    <>
      <Chat
        key={id}
        id={id}
        initialMessages={messages}
        initialChatModel={DEFAULT_CHAT_MODEL}
        initialVisibilityType="private"
        isReadonly={false}
        session={sessionFromUser()}
        autoResume={Boolean(chatId)}
      />
      <DataStreamHandler />
    </>
  );
}
