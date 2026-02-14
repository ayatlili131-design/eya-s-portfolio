import { requireRole } from '@/lib/auth';
import { getPb } from '@/lib/pocketbase';

export default async function MinePage() {
  const user = await requireRole(['LEVEL1']);
  const pb = getPb();
  const incidents = await pb.collection('incidents').getFullList({ filter: `createdBy = "${user.id}"`, sort: '-created' });

  return (
    <section className="card">
      <h2 className="text-lg font-semibold">Mes signalements</h2>
      <div className="mt-3 space-y-2">
        {incidents.map((incident) => (
          <article className="rounded border p-3" key={incident.id}>
            <p><b>Statut:</b> {incident.status}</p>
            <p><b>Priorité:</b> {incident.priority} ({incident.severityScore})</p>
            <p><b>Enfant:</b> {incident.childNameMasked}</p>
            <p><b>Auteur:</b> {incident.abuserNameMasked}</p>
            <p className="text-sm text-slate-600">{incident.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
