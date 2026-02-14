import { NextRequest, NextResponse } from 'next/server';
import { authCookieName } from '@/lib/auth';
import { getPb } from '@/lib/pocketbase';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const pb = getPb();
  const auth = await pb.collection('users').authWithPassword(body.email, body.password);
  const user = {
    id: auth.record.id,
    email: auth.record.email,
    name: auth.record.name,
    role: auth.record.role,
    villageScope: auth.record.villageScope,
    programScope: auth.record.programScope
  };

  const res = NextResponse.json({ ok: true, user });
  res.cookies.set(authCookieName, encodeURIComponent(JSON.stringify(user)), { httpOnly: true, sameSite: 'lax', path: '/' });
  return res;
}
