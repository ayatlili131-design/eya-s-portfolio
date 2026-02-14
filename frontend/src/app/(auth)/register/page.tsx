'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', villageScope: 'village-a', programScope: 'Education' });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/auth/register', { method: 'POST', body: JSON.stringify(form) });
    if (res.ok) router.push('/login');
  }

  return (
    <section className="card max-w-md mx-auto">
      <h2 className="text-lg font-semibold">Inscription déclarant</h2>
      <form onSubmit={submit} className="space-y-2 mt-3">
        {Object.entries(form).map(([k, v]) => (
          <input key={k} className="w-full border rounded p-2" placeholder={k} value={v} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
        ))}
        <button className="w-full rounded bg-primary text-white p-2">Créer compte</button>
      </form>
    </section>
  );
}
