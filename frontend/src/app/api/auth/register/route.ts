import { NextRequest, NextResponse } from 'next/server';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const pb = getPb();
  const user = await pb.collection('users').create({
    email: body.email,
    password: body.password,
    passwordConfirm: body.password,
    name: body.name,
    role: 'LEVEL1',
    villageScope: body.villageScope,
    programScope: body.programScope
  });
  return NextResponse.json({ ok: true, userId: user.id });
}
