import { NextRequest, NextResponse } from 'next/server';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const pb = getPb();
  await pb.collection('activity_log').create(body);
  return NextResponse.json({ ok: true });
}
