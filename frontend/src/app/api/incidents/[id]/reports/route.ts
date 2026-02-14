import { NextRequest, NextResponse } from 'next/server';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const pb = getPb();
  const rec = await pb.collection('confidential_reports').create({ incidentId: params.id, author: body.authorId, content: body.content, visibility: 'LEVEL2_LEVEL3' });
  await pb.collection('activity_log').create({ actorId: body.authorId, actionType: 'confidential_report.create', entityType: 'incident', entityId: params.id, metadata: { reportId: rec.id } });
  return NextResponse.json({ ok: true });
}
