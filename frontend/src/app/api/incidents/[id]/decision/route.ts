import { NextRequest, NextResponse } from 'next/server';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const pb = getPb();
  await pb.collection('decisions').create({ incidentId: params.id, author: body.authorId, decisionType: body.decisionType, notes: body.notes, sanctions: body.sanctions, followUp: body.followUp, closedAt: new Date().toISOString() });
  await pb.collection('incidents').update(params.id, { status: 'closed', archived: true });
  await pb.collection('activity_log').create({ actorId: body.authorId, actionType: 'incident.decision_close', entityType: 'incident', entityId: params.id, metadata: body });
  return NextResponse.json({ ok: true });
}
