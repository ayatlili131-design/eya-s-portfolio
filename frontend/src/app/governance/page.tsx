import { requireRole } from '@/lib/auth';
import { getPb } from '@/lib/pocketbase';
import Link from 'next/link';
import { Analytics } from './analytics';

function groupBy(records: any[], key: string) {
  const m = new Map<string, number>();
  for (const r of records) m.set(r[key], (m.get(r[key]) || 0) + 1);
  return Array.from(m.entries()).map(([name, count]) => ({ name, count }));
}

export default async function GovernancePage() {
  await requireRole(['LEVEL3']);
  const pb = getPb();
  const incidents = await pb.collection('incidents').getFullList({ sort: '-created' });

  return (
    <section className="space-y-3">
      <article className="card">
        <h2 className="text-lg font-semibold">Gouvernance & décision</h2>
        <div className="grid gap-2 md:grid-cols-2">
          {incidents.map((i) => (
            <div className="rounded border p-3" key={i.id}>
              <p>{i.description}</p><p className="text-sm">Village: {i.villageId} • {i.status} • {i.priority}</p>
              <Link className="text-primary" href={`/incidents/${i.id}/decision`}>Décider / Clôturer</Link>
            </div>
          ))}
        </div>
      </article>
      <Analytics byVillage={groupBy(incidents, 'villageId')} byStatus={groupBy(incidents, 'status')} />
    </section>
  );
}
