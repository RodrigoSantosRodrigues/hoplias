'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { bearerToken } from './session';
import { hrefForUiAction } from './ui-actions';

const chatbotUrl = '';

function chatStorageKey() {
  return 'hoplias-chat-id';
}

function ensureChatId() {
  const existing = window.localStorage.getItem(chatStorageKey());
  if (existing) return existing;
  const created = crypto.randomUUID();
  window.localStorage.setItem(chatStorageKey(), created);
  return created;
}

export default function ChatPanel({ onClose }) {
  const router = useRouter();
  const [text, setText] = useState('');
  const [log, setLog] = useState([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function send(event) {
    event.preventDefault();
    const content = text.trim();
    if (!content || pending) return;
    setText('');
    setError('');
    setPending(true);
    setLog((current) => [...current, { role: 'user', text: content }, { role: 'assistant', text: '' }]);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${bearerToken()}`,
        },
        body: JSON.stringify({
          id: ensureChatId(),
          message: {
            id: crypto.randomUUID(),
            role: 'user',
            parts: [{ type: 'text', text: content }],
          },
          selectedChatModel: 'chat-model',
          selectedVisibilityType: 'private',
        }),
      });
      if (!response.ok || !response.body) {
        const detail = await response.text();
        throw new Error(detail || `Chat HTTP ${response.status}`);
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assistant = '';
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buffer += decoder.decode(chunk.value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        lines.forEach((line) => {
          const payload = line.startsWith('data:') ? line.slice(5).trim() : '';
          if (!payload || payload === '[DONE]') return;
          try {
            const event = JSON.parse(payload);
            if (event.type === 'text-delta' && event.delta) assistant += event.delta;
            if (event.delta && typeof event.delta === 'string' && !event.type) assistant += event.delta;
            const raw = JSON.stringify(event);
            const match = raw.match(/"uiAction":(\{[^{}]+\})/);
            if (match) {
              const action = JSON.parse(match[1]);
              const href = hrefForUiAction(action);
              if (href) router.push(href);
            }
          } catch (parseError) {
            assistant += '';
          }
        });
        const snapshot = assistant;
        setLog((current) => {
          const next = current.slice();
          next[next.length - 1] = { role: 'assistant', text: snapshot };
          return next;
        });
      }
    } catch (sendError) {
      setError(sendError.message || 'Chat unavailable');
    } finally {
      setPending(false);
    }
  }

  return (
    <aside className="chat-drawer">
      <header className="topbar">
        <strong>Chat</strong>
        <button type="button" className="btn ghost" onClick={onClose}>Close</button>
      </header>
      <div className="chat-log">
        {log.map((item, index) => (
          <div key={`${item.role}-${index}`} className={`bubble ${item.role}`}>{item.text}</div>
        ))}
        {error && <p className="error">{error}</p>}
      </div>
      <form onSubmit={send} style={{ display: 'flex', gap: 8, padding: 12 }}>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Message" style={{ flex: 1 }} />
        <button className="btn" type="submit" disabled={pending}>Send</button>
      </form>
    </aside>
  );
}
