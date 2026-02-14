import { requireRole } from '@/lib/auth';
import { NewReportForm } from './report-form';

export default async function NewReportPage() {
  const user = await requireRole(['LEVEL1']);
  return <NewReportForm userId={user.id} villageScope={user.villageScope || 'village-a'} />;
}
