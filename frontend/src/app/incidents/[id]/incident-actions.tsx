'use client';

export function IncidentActions({ incident, reports, steps, userId }: { incident: any; reports: any[]; steps: any[]; userId: string }) {
  async function classify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await fetch(`/api/incidents/${incident.id}/classify`, {
      method: 'POST',
      body: JSON.stringify({ actorId: userId, status: fd.get('status'), classification: fd.get('classification'), escalatedToLevel3: fd.get('escalatedToLevel3') === 'on' })
    });
    alert('Classification enregistrée');
  }

  async function addReport(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await fetch(`/api/incidents/${incident.id}/reports`, { method: 'POST', body: JSON.stringify({ authorId: userId, content: fd.get('content') }) });
    alert('Rapport ajouté');
  }

  async function addStep(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set('incidentId', incident.id);
    fd.set('actorId', userId);
    await fetch('/api/procedure-steps', { method: 'POST', body: fd });
    alert('Étape ajoutée');
  }

  return (
    <>
      <form className="card space-y-2" onSubmit={classify}>
        <h3 className="font-semibold">Classification</h3>
        <select name="classification" className="border rounded p-2 w-full"><option>sauvegarde</option><option>prise_en_charge</option><option>faux</option></select>
        <select name="status" className="border rounded p-2 w-full"><option value="in_progress">in_progress</option><option value="false">false</option><option value="closed">closed</option></select>
        <label className="text-sm"><input type="checkbox" name="escalatedToLevel3" /> Escalader niveau 3</label>
        <button className="rounded bg-primary px-3 py-2 text-white">Enregistrer</button>
      </form>
      <form className="card space-y-2" onSubmit={addReport}>
        <h3 className="font-semibold">Rapport confidentiel</h3>
        <textarea name="content" className="border rounded p-2 w-full" required />
        <button className="rounded bg-secondary px-3 py-2 text-white">Ajouter rapport</button>
        <ul className="text-sm list-disc pl-5">{reports.map((r) => <li key={r.id}>{r.content}</li>)}</ul>
      </form>
      <form className="card space-y-2" onSubmit={addStep}>
        <h3 className="font-semibold">Étapes procédure</h3>
        <input name="stepName" className="border rounded p-2 w-full" placeholder="Nom étape" required />
        <input name="dueDate" type="date" className="border rounded p-2 w-full" required />
        <input name="uploadedTemplateFile" type="file" className="border rounded p-2 w-full" />
        <button className="rounded bg-secondary px-3 py-2 text-white">Ajouter étape</button>
        <ul className="text-sm list-disc pl-5">{steps.map((s) => <li key={s.id}>{s.stepName} (échéance: {s.dueDate})</li>)}</ul>
      </form>
    </>
  );
}
