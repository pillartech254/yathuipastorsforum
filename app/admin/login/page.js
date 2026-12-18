'use client';
import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) throw err;
      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(
        err.name === 'AbortError'
          ? 'The sign-in request timed out. Check your connection and confirm the Supabase URL and anon key in Vercel, then try again.'
          : err.message || 'Sign in failed. Check your email and password.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-card">
      <h1 style={{ fontSize: '1.8rem' }}>Admin sign in</h1>
      {params.get('setup') && (
        <div className="msg info">Supabase is not connected yet. Add the two environment variables from .env.example, then redeploy.</div>
      )}
      {params.get('denied') && (
        <div className="msg error">This account is not an admin of the forum site. Ask the site owner to add you.</div>
      )}
      {error && <div className="msg error">{error}</div>}
      <form onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className="btn dark" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
