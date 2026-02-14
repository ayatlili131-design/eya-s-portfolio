import { NextRequest, NextResponse } from 'next/server';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const pb = getPb();
  await pb.collection('incidents').update(params.id, {
    status: body.status,
    classification: body.classification,
    escalatedToLevel3: !!body.escalatedToLevel3
  });
  await pb.collection('activity_log').create({ actorId: body.actorId, actionType: 'incident.classify', entityType: 'incident', entityId: params.id, metadata: body });
  return NextResponse.json({ ok: true });
}
