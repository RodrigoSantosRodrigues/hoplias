'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useIntl } from 'react-intl';
import { useTheme } from 'next-themes';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import logoLight from '../assets/images/logo-new.png';
import logoDark from '../assets/images/logo-new-white.png';
import { login, loginGoogle, register, recoverEmail, recoverValidateCode, recoverPassword } from '../services/user-service';
import { persistLogin } from './session';

const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
  || '153216163963-s93iv7hudqoobm1q1t9t9eehhfe554nd.apps.googleusercontent.com';

function messageFrom(error, fallback) {
  return error?.response?.data?.message || error?.message || fallback;
}

export default function AuthForm({ mode, initialCode = '' }) {
  const router = useRouter();
  const intl = useIntl();
  const { resolvedTheme, theme } = useTheme();
  const logo = (resolvedTheme || theme) === 'dark' ? logoDark : logoLight;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState(initialCode);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [pending, setPending] = useState(false);

  async function onLogin(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await login({ email, password });
      if (response.data?.error) {
        setError(response.data.message || 'Login failed');
        return;
      }
      persistLogin(response.data);
      router.replace('/home');
    } catch (loginError) {
      setError(messageFrom(loginError, 'Login failed'));
    } finally {
      setPending(false);
    }
  }

  async function onGoogle(credential) {
    setPending(true);
    setError('');
    try {
      const response = await loginGoogle({ token: credential, invite_id: null });
      if (response.data?.error) {
        setError(response.data.message || 'Google login failed');
        return;
      }
      persistLogin(response.data);
      router.replace('/home');
    } catch (loginError) {
      setError(messageFrom(loginError, 'Google login failed'));
    } finally {
      setPending(false);
    }
  }

  async function onRegister(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await register({ name, email });
      if (response.data?.success === false || response.data?.error) {
        setError(response.data.message || 'Could not create the account');
        return;
      }
      router.push('/user/activate');
    } catch (registerError) {
      setError(messageFrom(registerError, 'Could not create the account'));
    } finally {
      setPending(false);
    }
  }

  async function onForgot(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await recoverEmail({ email });
      if (response.data?.success === false || response.data?.error) {
        setError(response.data.message || 'Could not send the code');
        return;
      }
      setInfo('If the account exists, the activation code was sent.');
      router.push('/user/activate');
    } catch (recoverError) {
      setError(messageFrom(recoverError, 'Could not send the code'));
    } finally {
      setPending(false);
    }
  }

  async function onActivate(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await recoverValidateCode({ code });
      if (response.data?.success === false || response.data?.error) {
        setError(response.data.message || 'Invalid code');
        return;
      }
      router.push(`/user/reset-password?code=${encodeURIComponent(code)}`);
    } catch (validateError) {
      setError(messageFrom(validateError, 'Invalid code'));
    } finally {
      setPending(false);
    }
  }

  async function onReset(event) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await recoverPassword({ code, password });
      if (response.data?.success === false || response.data?.error) {
        setError(response.data.message || 'Could not update the password');
        return;
      }
      router.push('/user/login');
    } catch (resetError) {
      setError(messageFrom(resetError, 'Could not update the password'));
    } finally {
      setPending(false);
    }
  }

  const submit = {
    login: onLogin,
    register: onRegister,
    forgot: onForgot,
    activate: onActivate,
    reset: onReset,
  }[mode];

  const title = {
    login: 'Enter your access password.',
    register: 'Create an account.',
    forgot: 'Recover access by email.',
    activate: 'Enter the code sent by email.',
    reset: 'Choose a new password.',
  }[mode];

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <main className="flex min-h-dvh items-center justify-center bg-background p-6 text-foreground">
        <section className="grid w-full max-w-4xl overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm md:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden bg-zinc-950">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src="/video/7020026_dna.mp4" type="video/mp4" />
            </video>
            <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end gap-3 bg-gradient-to-t from-black/70 to-transparent p-8 text-white">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                  {intl.messages['home.cnn'] || 'Neural and Convolutional Networks'}
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                  {intl.messages['home.ml'] || 'Machine Learning'}
                </span>
              </div>
              <p className="text-sm leading-relaxed">
                {intl.messages['home.label-video-2'] || 'Chromosomal analyses with CNN and ML.'}
              </p>
            </div>
          </div>
          <form className="flex flex-col gap-4 p-8" onSubmit={submit}>
            <img src={logo.src || logo} alt="Hoplias" className="h-9 w-auto self-start" />
            <h1 className="text-xl font-semibold">{title}</h1>
            {mode === 'register' && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(event) => setName(event.target.value)} required />
              </div>
            )}
            {(mode === 'login' || mode === 'register' || mode === 'forgot') && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            )}
            {(mode === 'activate' || mode === 'reset') && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="code">Code</Label>
                <Input id="code" value={code} onChange={(event) => setCode(event.target.value)} required />
              </div>
            )}
            {(mode === 'login' || mode === 'reset') && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </div>
            )}
            {error && <p className="text-sm text-destructive">{error}</p>}
            {info && <p className="text-sm text-muted-foreground">{info}</p>}
            <Button type="submit" disabled={pending}>Continue</Button>
            {mode === 'login' && (
              <div>
                <GoogleLogin
                  onSuccess={(response) => onGoogle(response.credential)}
                  onError={() => setError('Google login failed')}
                />
              </div>
            )}
            <p className="text-sm text-muted-foreground">
              <Link className="underline-offset-4 hover:underline" href="/user/login">Login</Link>
              {' · '}
              <Link className="underline-offset-4 hover:underline" href="/user/register">Create account</Link>
              {' · '}
              <Link className="underline-offset-4 hover:underline" href="/user/forgot-password">Forgot password</Link>
            </p>
          </form>
        </section>
      </main>
    </GoogleOAuthProvider>
  );
}
