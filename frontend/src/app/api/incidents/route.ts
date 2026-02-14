import { NextRequest, NextResponse } from 'next/server';
import { computeSeverity } from '@/lib/ai';
import { encryptSensitive, maskSensitive } from '@/lib/crypto';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest) {
  const body = await req.formData();
  const incidentType = String(body.get('incidentType')) as 'sante' | 'comportement' | 'violence' | 'negligence' | 'autre';
  const urgency = String(body.get('urgency')) as 'low' | 'med' | 'high' | 'critical';
  const description = String(body.get('description'));
  const childName = String(body.get('childName') || '');
  const abuserName = String(body.get('abuserName') || '');
  const severity = computeSeverity({ incidentType, urgency, description });
  const pb = getPb();

  const incident = await pb.collection('incidents').create({
    createdBy: body.get('createdBy'),
    anonymous: body.get('anonymous') === 'true',
    villageId: body.get('villageId'),
    incidentType,
    urgency,
    description,
    childNameCipher: encryptSensitive(childName),
    abuserNameCipher: encryptSensitive(abuserName),
    childNameMasked: maskSensitive(childName),
    abuserNameMasked: maskSensitive(abuserName),
    status: 'pending',
    severityScore: severity.score,
    criticalKeywords: severity.keywords,
    priority: severity.priority
  });

  const file = body.get('file');
  if (file && file instanceof File) {
    if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: 'File too large' }, { status: 400 });
    if (!['image/', 'audio/', 'video/'].some((p) => file.type.startsWith(p))) {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
    }
    await pb.collection('attachments').create({ incidentId: incident.id, file, mime: file.type, size: file.size, uploader: body.get('createdBy') });
  }

  await pb.collection('activity_log').create({ actorId: body.get('createdBy'), actionType: 'incident.create', entityType: 'incident', entityId: incident.id, metadata: { urgency, incidentType } });

  return NextResponse.json({ ok: true, incidentId: incident.id, severity });
}
