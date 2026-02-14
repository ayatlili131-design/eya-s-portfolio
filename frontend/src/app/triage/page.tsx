import { requireRole } from '@/lib/auth';
import { getPb } from '@/lib/pocketbase';
import Link from 'next/link';

export default async function TriagePage() {
  const user = await requireRole(['LEVEL2']);
  const pb = getPb();
  const incidents = await pb.collection('incidents').getFullList({ filter: `villageId = "${user.villageScope}"`, sort: '-severityScore' });

  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-semibold">Triage & traitement</h2>
      <p className="text-sm">Notifications en temps réel via cloche globale.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left"><th>ID</th><th>Type</th><th>Urgence</th><th>Statut</th><th>Priorité</th><th/></tr></thead>
          <tbody>
            {incidents.map((i) => (
              <tr key={i.id} className="border-t">
                <td>{i.id.slice(0, 6)}</td><td>{i.incidentType}</td><td>{i.urgency}</td><td>{i.status}</td><td>{i.priority}</td>
                <td><Link className="text-primary" href={`/incidents/${i.id}`}>Ouvrir</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
