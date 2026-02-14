import { requireRole } from '@/lib/auth';
import { getPb } from '@/lib/pocketbase';
import { decryptSensitive } from '@/lib/crypto';
import Link from 'next/link';
import { IncidentActions } from './incident-actions';

export default async function IncidentDetailPage({ params }: { params: { id: string } }) {
  const user = await requireRole(['LEVEL2', 'LEVEL3']);
  const pb = getPb();
  const incident = await pb.collection('incidents').getOne(params.id);
  const reports = await pb.collection('confidential_reports').getFullList({ filter: `incidentId = "${params.id}"` });
  const steps = await pb.collection('procedure_steps').getFullList({ filter: `incidentId = "${params.id}"` });
  const childName = decryptSensitive(incident.childNameCipher);
  const abuserName = decryptSensitive(incident.abuserNameCipher);

  return (
    <section className="space-y-3">
      <article className="card">
        <h2 className="text-lg font-semibold">Incident {incident.id}</h2>
        <p>{incident.description}</p>
        <p>Sensibles: {user.role === 'LEVEL2' || user.role === 'LEVEL3' ? `${childName} / ${abuserName}` : `${incident.childNameMasked} / ${incident.abuserNameMasked}`}</p>
        <p>Keywords critiques: {(incident.criticalKeywords || []).join(', ')}</p>
        {user.role === 'LEVEL3' && <Link className="text-primary" href={`/incidents/${params.id}/decision`}>Décision gouvernance</Link>}
      </article>
      <IncidentActions incident={incident} reports={reports} steps={steps} userId={user.id} />
    </section>
  );
}
