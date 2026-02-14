'use client';

import { useState } from 'react';

export function NewReportForm({ userId, villageScope }: { userId: string; villageScope: string }) {
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set('createdBy', userId);
    fd.set('villageId', villageScope);
    const res = await fetch('/api/incidents', { method: 'POST', body: fd });
    setMsg(res.ok ? 'Signalement envoyé' : 'Erreur envoi');
    if (res.ok) e.currentTarget.reset();
  }

  return (
    <section className="card">
      <h2 className="text-lg font-semibold">Créer un signalement</h2>
      <form className="grid gap-2 md:grid-cols-2 mt-3" onSubmit={submit}>
        <label className="text-sm">Anonyme<select name="anonymous" className="w-full border rounded p-2"><option value="false">Non</option><option value="true">Oui</option></select></label>
        <label className="text-sm">Type<select name="incidentType" className="w-full border rounded p-2"><option value="sante">Santé</option><option value="comportement">Comportement</option><option value="violence">Violence</option><option value="negligence">Négligence</option><option value="autre">Autre</option></select></label>
        <label className="text-sm">Urgence<select name="urgency" className="w-full border rounded p-2"><option value="low">Basse</option><option value="med">Moyenne</option><option value="high">Haute</option><option value="critical">Critique</option></select></label>
        <input className="border rounded p-2" name="childName" placeholder="Nom enfant (sensible)" />
        <input className="border rounded p-2" name="abuserName" placeholder="Nom auteur présumé (sensible)" />
        <input className="border rounded p-2" type="file" name="file" accept="image/*,audio/*,video/*" />
        <textarea className="border rounded p-2 md:col-span-2" rows={4} name="description" placeholder="Description" required />
        <button className="rounded bg-primary px-3 py-2 text-white md:col-span-2">Soumettre</button>
      </form>
      {msg && <p className="mt-2 text-sm">{msg}</p>}
    </section>
  );
}
