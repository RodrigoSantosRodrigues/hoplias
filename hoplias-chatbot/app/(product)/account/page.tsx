'use client';

import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { getMe, updateMe } from '../../../src/services/user-service';
import { formatCnpjCpf, formatPhoneNumber } from '../../../src/helpers/Utils';

export default function AccountPage() {
  const intl = useIntl();
  const [ready, setReady] = useState(false);
  const [id, setId] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [document, setDocument] = useState('');
  const [codePhone, setCodePhone] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const text = (key, fallback) => intl.messages[key] || fallback;

  useEffect(() => {
    getMe()
      .then((response) => response.data?.data || response.data)
      .then((user) => {
        setId(user?.id || null);
        setName(user?.name || '');
        setEmail(user?.email || '');
        setDocument(user?.cpf_cnpj || '');
        setCodePhone(user?.code_country || '');
        setPhone(user?.phone || '');
      })
      .catch(() => setError(text('account.save-failed', 'Could not update the profile.')))
      .finally(() => setReady(true));
  }, []);

  async function save(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    setMessage('');
    const payload = {
      name,
      email,
      code_country: codePhone,
      phone,
      cpf_cnpj: document,
    };
    if (password.length >= 6) payload.password = password;
    try {
      const response = await updateMe(id, payload);
      if (response?.status === 200 || response?.data) {
        setPassword('');
        setMessage(text('account.saved', 'Profile updated.'));
      } else {
        setError(text('account.save-failed', 'Could not update the profile.'));
      }
    } catch (saveError) {
      setError(saveError?.response?.data?.message || text('account.save-failed', 'Could not update the profile.'));
    } finally {
      setPending(false);
    }
  }

  if (!ready) return <main><div className="loading" /></main>;

  return (
    <main>
      <h1>{text('account.page-title', 'Account')}</h1>
      <p className="muted">{text('menu.account', 'My Account')}</p>
      <form className="card account-form" onSubmit={save}>
        <label className="field">{text('pages.complete-name', 'Full Name')}
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label className="field">{text('pages.email', 'Email')}
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label className="field">{text('pages.password', 'Password')}
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" />
        </label>
        <label className="field">{text('pages.document-cpf', 'Document')}
          <input value={document} maxLength={18} onChange={(event) => setDocument(formatCnpjCpf(event.target.value))} />
        </label>
        <label className="field">{text('pages.phone', 'Phone')}
          <input value={phone} onChange={(event) => setPhone(formatPhoneNumber(event.target.value))} />
        </label>
        <label className="field">{text('account.country-code', 'Country code')}
          <input value={codePhone} onChange={(event) => setCodePhone(event.target.value)} />
        </label>
        {message && <p className="muted">{message}</p>}
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit" disabled={pending || !name || !email}>
          {text('pages.submit', 'Save')}
        </button>
      </form>
    </main>
  );
}
