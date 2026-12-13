'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';
import api from '../../../src/services/api-service';
import { getMe } from '../../../src/services/user-service';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const SERVICE_NAMES = ['api-service', 'gateway', 'segmentation', 'classification', 'ideogram', 'redis', 'rabbitmq', 'mongo'];
const INTEGRATION_NAMES = ['email', 's3', 'gcp', 'local'];
const QUEUE_NAMES = ['centromere_queue', 'preclassification_queue', 'classification_queue', 'ideogram_queue'];

function safeStatus(payload) {
  const source = payload?.services ? payload : payload?.data || {};
  const services = {};
  SERVICE_NAMES.forEach((name) => {
    if (source.services?.[name]) {
      services[name] = { reachable: Boolean(source.services[name].reachable) };
    }
  });
  const integrations = {};
  INTEGRATION_NAMES.forEach((name) => {
    if (source.integrations?.[name]) {
      integrations[name] = {
        configured: Boolean(source.integrations[name].configured),
        reachable: Boolean(source.integrations[name].reachable),
      };
    }
  });
  const queues = (source.queues || [])
    .filter((item) => QUEUE_NAMES.includes(item?.name))
    .map((item) => ({
      name: item.name,
      messages: typeof item.messages === 'number' ? item.messages : null,
      unavailable: item.messages == null,
    }));
  return {
    services,
    integrations,
    queues,
    stuck: { count: Number(source.stuck?.count) || 0 },
  };
}

export default function SettingsPage() {
  const intl = useIntl();
  const router = useRouter();
  const text = (id, fallback) => intl.messages[id] || fallback;
  const [allowed, setAllowed] = useState(false);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');
  const [queue, setQueue] = useState('centromere_queue');
  const [pending, setPending] = useState(false);
  const [confirmPurge, setConfirmPurge] = useState(false);

  async function load() {
    setError('');
    try {
      const response = await api.get('/admin/status');
      setStatus(safeStatus(response.data));
    } catch (loadError) {
      const code = loadError?.response?.status;
      setStatus(null);
      setError(code === 403
        ? text('settings.admin-required', 'Administrator session required')
        : text('settings.status-unavailable', 'Status unavailable'));
    }
  }

  useEffect(() => {
    getMe()
      .then((response) => response.data?.data || response.data)
      .then((profile) => {
        if (!profile?.is_administrator) {
          router.replace('/home');
          return;
        }
        setAllowed(true);
        load();
      })
      .catch(() => router.replace('/home'));
  }, []);

  async function purge() {
    if (!QUEUE_NAMES.includes(queue)) return;
    setError('');
    setPending(true);
    try {
      await api.post('/admin/queues/purge', { name: queue });
      await load();
    } catch (purgeError) {
      const code = purgeError?.response?.status;
      setError(code === 403
        ? text('settings.admin-required', 'Administrator session required')
        : text('settings.purge-failed', 'Could not purge the queue'));
    } finally {
      setPending(false);
      setConfirmPurge(false);
    }
  }

  if (!allowed) return null;

  return (
    <main className="settings-page">
      <header className="settings-header">
        <div>
          <h1>{text('menu.settings', 'Settings')}</h1>
          <p className="muted">{text('settings.monitor-detail', 'Service health, integrations, and analysis queues.')}</p>
        </div>
        <button type="button" className="btn ghost" onClick={load}>{text('settings.refresh', 'Refresh status')}</button>
      </header>
      {error && <section className="card"><p className="error">{error}</p></section>}
      {status && (
        <>
          <section className="card">
            <h2>{text('settings.services', 'Services')}</h2>
            <div className="monitor-grid">
              {Object.entries(status.services).map(([name, item]) => (
                <article className="monitor-item" key={name}>
                  <span className={item.reachable ? 'dot ok' : 'dot bad'} />
                  <strong>{name}</strong>
                  <span className="muted">{item.reachable ? text('settings.reachable', 'reachable') : text('settings.down', 'down')}</span>
                </article>
              ))}
            </div>
          </section>
          <section className="card">
            <h2>{text('settings.integrations', 'Integrations')}</h2>
            <div className="monitor-grid">
              {Object.entries(status.integrations).map(([name, item]) => (
                <article className="monitor-item" key={name}>
                  <span className={item.reachable ? 'dot ok' : 'dot bad'} />
                  <strong>{name}</strong>
                  <span className="muted">
                    {item.configured ? text('settings.configured', 'configured') : text('settings.off', 'off')}
                    {' · '}
                    {item.reachable ? text('settings.reachable', 'reachable') : text('settings.not-reachable', 'not reachable')}
                  </span>
                </article>
              ))}
            </div>
          </section>
          <section className="card">
            <h2>{text('settings.queues', 'Queues')}</h2>
            <p className="muted">{text('settings.stuck', 'Stuck analyses')}: {status.stuck.count}</p>
            {status.queues.map((item) => (
              <div className="status-row" key={item.name}>
                <span>{item.name}</span>
                <span>{item.unavailable ? text('settings.unavailable', 'unavailable') : item.messages}</span>
              </div>
            ))}
            <label className="field">{text('settings.queue', 'Queue')}
              <select value={queue} onChange={(event) => setQueue(event.target.value)}>
                {QUEUE_NAMES.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>
            <button type="button" className="btn" onClick={() => setConfirmPurge(true)} disabled={pending}>
              {text('settings.clear-queue', 'Clear queue')}
            </button>
          </section>
        </>
      )}
      <AlertDialog open={confirmPurge} onOpenChange={setConfirmPurge}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{text('settings.clear-title', 'Clear this queue?')}</AlertDialogTitle>
            <AlertDialogDescription>
              {text('settings.clear-detail', 'Pending messages in this queue will be removed.')} {queue}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{text('chrome.cancel', 'Cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={purge}>{text('settings.clear-confirm', 'Clear')}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
