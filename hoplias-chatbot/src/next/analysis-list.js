'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getBySearch as searchKaryotype, getById as karyotypeById } from '../services/kariotype-service';
import { getBySearch as searchIdeogram, getById as ideogramById } from '../services/ideogram-service';

export default function AnalysisList({ kind, recordId }) {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [record, setRecord] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const search = kind === 'ideogram' ? searchIdeogram : searchKaryotype;
    if (recordId) {
      const load = kind === 'ideogram' ? ideogramById : karyotypeById;
      load(recordId)
        .then((response) => setRecord(response.data?.data || response.data))
        .catch((loadError) => setError(loadError?.response?.data?.message || 'Could not load'));
      return;
    }
    search(20, kind === 'ideogram' ? '-created_at' : { column: '-created_at' }, 1, '', '', '', '', '')
      .then((response) => setItems(response.data?.items || []))
      .catch((loadError) => setError(loadError?.response?.data?.message || 'Could not list'));
  }, [kind, recordId]);

  if (recordId) {
    return (
      <main>
        <h1>{record?.name || kind}</h1>
        <pre className="card">{JSON.stringify(record, null, 2)}</pre>
      </main>
    );
  }

  const open = kind === 'ideogram' ? '/analysis/data-editor' : '/analysis/editor';
  const details = kind === 'ideogram' ? '/analysis/details-ideogram' : '/analysis/details-kariotype';

  return (
    <main>
      <h1>{kind === 'ideogram' ? 'Ideograms' : 'Karyotypes'}</h1>
      {error && <p className="error">{error}</p>}
      <div className="card">
        {items.map((item) => {
          const id = item.id || item._id;
          return (
            <div className="list-row" key={id}>
              <div>
                <strong>{item.name || id}</strong>
                <div className="muted">{item.status}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn ghost" onClick={() => router.push(`${details}?e=${id}`)}>Details</button>
                <button type="button" className="btn" onClick={() => router.push(`${open}?e=${id}`)}>Open</button>
              </div>
            </div>
          );
        })}
        {items.length === 0 && <p className="muted">No analyses yet.</p>}
      </div>
    </main>
  );
}
