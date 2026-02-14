'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const forbidden = useSearchParams().get('forbidden');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    if (!res.ok) return setError('Échec connexion');
    router.push('/account');
    router.refresh();
  }

  return (
    <section className="card max-w-md mx-auto">
      <h2 className="text-lg font-semibold">Connexion</h2>
      {forbidden && <p className="text-red-600 text-sm">Accès refusé.</p>}
      <form onSubmit={submit} className="space-y-2 mt-3">
        <input className="w-full border rounded p-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full border rounded p-2" type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full rounded bg-primary text-white p-2">Se connecter</button>
      </form>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <a className="text-sm text-primary" href="/register">Créer un compte terrain</a>
    </section>
  );
}
