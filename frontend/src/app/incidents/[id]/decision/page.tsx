import { requireRole } from '@/lib/auth';
import { DecisionForm } from './form';

export default async function DecisionPage({ params }: { params: { id: string } }) {
  const user = await requireRole(['LEVEL3']);
  return <DecisionForm incidentId={params.id} userId={user.id} />;
}
