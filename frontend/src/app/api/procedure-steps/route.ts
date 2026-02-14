import { NextRequest, NextResponse } from 'next/server';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest) {
  const body = await req.formData();
  const pb = getPb();
  const rec = await pb.collection('procedure_steps').create({
    incidentId: body.get('incidentId'),
    stepName: body.get('stepName'),
    dueDate: body.get('dueDate'),
    completedAt: body.get('completedAt') || null,
    uploadedTemplateFile: body.get('uploadedTemplateFile')
  });
  await pb.collection('activity_log').create({ actorId: body.get('actorId'), actionType: 'procedure_step.create', entityType: 'incident', entityId: String(body.get('incidentId')), metadata: { stepId: rec.id } });
  return NextResponse.json({ ok: true });
}
