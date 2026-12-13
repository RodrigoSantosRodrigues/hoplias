'use client';

import React, { useState } from 'react';
import { useIntl } from 'react-intl';

const questions = [1, 2, 3, 4, 5, 6, 7];

export default function KnowledgePage() {
  const intl = useIntl();
  const [open, setOpen] = useState(0);
  return (
    <main>
      <h1>{intl.messages['menu.knowledge'] || 'Knowledge'}</h1>
      {questions.map((number) => (
        <article className="card" key={number} style={{ marginBottom: 12 }}>
          <button type="button" className="linkish" onClick={() => setOpen(number)} style={{ background: 'none', border: 0, color: 'inherit', cursor: 'pointer', padding: 0 }}>
            <strong>{intl.messages[`faq.question-${number}`]}</strong>
          </button>
          {open === number && (
            <div className="muted" dangerouslySetInnerHTML={{ __html: intl.messages[`faq.answer-${number}`] || '' }} />
          )}
        </article>
      ))}
    </main>
  );
}
