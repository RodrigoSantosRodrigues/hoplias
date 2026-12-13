'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';
import { ChevronLeft, ChevronRight, Dna, Microscope } from 'lucide-react';
import { getBySearch as searchKaryotype, getById as karyotypeById } from '../services/kariotype-service';
import { getBySearch as searchIdeogram, getById as ideogramById } from '../services/ideogram-service';
import { calculateTotalPage } from '../helpers/Utils';

const PAGE_SIZE = 8;

const STATUSES = [
  'PENDING',
  'CANCELED',
  'COMPLETED',
  'PLANNED',
  'PAUSED',
  'SEGMENTED_CHROMOSOMES',
  'CENTROMERE_LOCALIZED',
  'CLASSIFIED_CHROMOSOMES',
  'IDEOGRAM_BUILDED',
];

const STATUS_KEYS = {
  PENDING: 'status.pending',
  CANCELED: 'status.canceled',
  COMPLETED: 'status.completed',
  PLANNED: 'status.planned',
  PAUSED: 'status.paused',
  SEGMENTED_CHROMOSOMES: 'status.segmented_chromosomes',
  CENTROMERE_LOCALIZED: 'status.centromere_localized',
  CLASSIFIED_CHROMOSOMES: 'status.classified_chromosomes',
  IDEOGRAM_BUILDED: 'status.ideogram_builded',
};

function statusTone(status) {
  if (status === 'CLASSIFIED_CHROMOSOMES' || status === 'COMPLETED' || status === 'IDEOGRAM_BUILDED') return 'ok';
  if (status === 'CENTROMERE_LOCALIZED' || status === 'SEGMENTED_CHROMOSOMES') return 'info';
  if (status === 'CANCELED') return 'bad';
  return '';
}

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString();
}

export default function AnalysisList({ kind, recordId }) {
  const router = useRouter();
  const intl = useIntl();
  const [items, setItems] = useState([]);
  const [record, setRecord] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const text = (id, fallback) => intl.messages[id] || fallback;

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const load = kind === 'ideogram' ? ideogramById : karyotypeById;
    const searchItems = kind === 'ideogram' ? searchIdeogram : searchKaryotype;
    if (recordId) {
      load(recordId)
        .then((response) => setRecord(response.data?.data || response.data))
        .catch((loadError) => setError(loadError?.response?.data?.message || 'Could not load'));
      return undefined;
    }
    let cancelled = false;
    const order = kind === 'ideogram' ? '-created_at' : { column: '-created_at' };
    searchItems(PAGE_SIZE, order, page, search, '', '', '', status)
      .then((response) => {
        if (cancelled) return;
        const data = response.data || {};
        const nextItems = data.items || [];
        const size = Number(data.page_size) || PAGE_SIZE;
        const total = Number(data.total);
        setItems(nextItems);
        setTotalPages(Number.isFinite(total) ? Math.max(1, calculateTotalPage(total, size) || 1) : (nextItems.length < size ? page : page + 1));
      })
      .catch((loadError) => {
        if (cancelled) return;
        setError(loadError?.response?.data?.message || 'Could not list');
        setItems([]);
      });
    return () => {
      cancelled = true;
    };
  }, [kind, recordId, page, search, status]);

  const title = kind === 'ideogram'
    ? text('menu.list-ideogram', 'List of Ideograms')
    : text('menu.list-kariotype', 'List of Karyotypes');
  const open = kind === 'ideogram' ? '/analysis/data-editor' : '/analysis/editor';

  if (recordId) {
    return (
      <main className="science-screen">
        <h1>{record?.name || title}</h1>
        {error && <p className="error">{error}</p>}
        <pre className="card record-json">{JSON.stringify(record, null, 2)}</pre>
      </main>
    );
  }

  return (
    <main className={`science-screen list-${kind}`}>
      <div className="section-head">
        <h1>{title}</h1>
        <div className="pager">
          <button type="button" className="btn ghost" aria-label={text('pages.previous', 'Previous')} disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
            <ChevronLeft size={16} />
          </button>
          <span>{page}/{totalPages}</span>
          <button type="button" className="btn ghost" aria-label={text('pages.next', 'Next')} disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="list-tools">
        <input
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder={text('pages.search', 'Search')}
          aria-label={text('pages.search', 'Search')}
        />
        <select
          value={status}
          aria-label={text('status.all', 'All Statuses')}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
        >
          <option value="">{text('status.all', 'All Statuses')}</option>
          {STATUSES.map((code) => (
            <option key={code} value={code}>{text(STATUS_KEYS[code], code)}</option>
          ))}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="record-list">
        {items.map((item) => {
          const id = item.id || item._id;
          const when = kind === 'ideogram' ? formatDate(item.created_at) : formatDate(item.modified_at || item.created_at);
          const statusKey = STATUS_KEYS[item.status];
          return (
            <article className="record-card" key={id}>
              <div className="record-main">
                {kind === 'kariotype' && item.base64 && <img src={item.base64} alt="" />}
                {kind === 'kariotype' && !item.base64 && (
                  <span className="record-mark"><Microscope size={22} /></span>
                )}
                {kind === 'ideogram' && (
                  <span className="record-mark"><Dna size={22} /></span>
                )}
                <div className="record-copy">
                  <strong>{item.name || id}</strong>
                  {item.status && (
                    <span className={`status-badge ${statusTone(item.status)}`}>
                      {statusKey ? text(statusKey, item.status) : item.status}
                    </span>
                  )}
                  {when && <span className="muted">{when}</span>}
                </div>
              </div>
              <div className="record-actions">
                <button type="button" className="btn" onClick={() => router.push(`${open}?e=${id}`)}>
                  {text('pages.open', 'Open')}
                </button>
              </div>
            </article>
          );
        })}
        {items.length === 0 && <p className="muted">{text('portal.no-items', 'No analyses created yet!')}</p>}
      </div>
    </main>
  );
}
