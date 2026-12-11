'use client';

import React, { useEffect, useState } from 'react';
import api from '../../../src/services/api-service';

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
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');
  const [queue, setQueue] = useState('centromere_queue');
  const [pending, setPending] = useState(false);

  async function load() {
    setError('');
    try {
      const response = await api.get('/admin/status');
      setStatus(safeStatus(response.data));
    } catch (loadError) {
      const code = loadError?.response?.status;
      setError(code === 403 ? 'Administrator session required' : 'Status unavailable');
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function purge() {
    if (!QUEUE_NAMES.includes(queue)) return;
    const confirmed = window.confirm(`Clear pending messages in ${queue}?`);
    if (!confirmed) return;
    setError('');
    setPending(true);
    try {
      await api.post('/admin/queues/purge', { name: queue });
      await load();
    } catch (purgeError) {
      const code = purgeError?.response?.status;
      setError(code === 403 ? 'Administrator session required' : 'Could not purge the queue');
    } finally {
      setPending(false);
    }
  }

  return (
    <main>
      <h1>Settings</h1>
      <button type="button" className="btn ghost" onClick={load}>Refresh status</button>
      {error && <p className="error">{error}</p>}
      {status && (
        <>
          <section className="card">
            <h2>Services</h2>
            {Object.entries(status.services).map(([name, item]) => (
              <div className="status-row" key={name}>
                <span>{name}</span>
                <span>{item.reachable ? 'reachable' : 'down'}</span>
              </div>
            ))}
          </section>
          <section className="card" style={{ marginTop: 16 }}>
            <h2>Integrations</h2>
            {Object.entries(status.integrations).map(([name, item]) => (
              <div className="status-row" key={name}>
                <span>{name}</span>
                <span>{item.configured ? 'configured' : 'off'} · {item.reachable ? 'reachable' : 'not reachable'}</span>
              </div>
            ))}
          </section>
          <section className="card" style={{ marginTop: 16 }}>
            <h2>Queues</h2>
            <p className="muted">Stuck analyses: {status.stuck.count}</p>
            {status.queues.map((item) => (
              <div className="status-row" key={item.name}>
                <span>{item.name}</span>
                <span>{item.unavailable ? 'unavailable' : item.messages}</span>
              </div>
            ))}
            <label className="field">Queue
              <select value={queue} onChange={(event) => setQueue(event.target.value)}>
                {QUEUE_NAMES.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </label>
            <button type="button" className="btn" onClick={purge} disabled={pending}>Clear queue</button>
          </section>
        </>
      )}
    </main>
  );
}
