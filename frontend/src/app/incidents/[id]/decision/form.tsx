'use client';

export function DecisionForm({ incidentId, userId }: { incidentId: string; userId: string }) {
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    const res = await fetch(`/api/incidents/${incidentId}/decision`, { method: 'POST', body: JSON.stringify({ ...body, authorId: userId }) });
    if (res.ok) alert('Décision enregistrée, incident clos');
  }

  return (
    <section className="card">
      <h2 className="text-lg font-semibold">Décision formelle</h2>
      <form onSubmit={submit} className="space-y-2 mt-2">
        <select name="decisionType" className="border rounded p-2 w-full"><option>prise_en_charge</option><option>sanction</option><option>suivi</option></select>
        <textarea className="border rounded p-2 w-full" name="notes" placeholder="Notes" required />
        <textarea className="border rounded p-2 w-full" name="sanctions" placeholder="Sanctions" />
        <textarea className="border rounded p-2 w-full" name="followUp" placeholder="Plan de suivi" />
        <button className="rounded bg-danger px-3 py-2 text-white">Valider et archiver</button>
      </form>
    </section>
  );
}
