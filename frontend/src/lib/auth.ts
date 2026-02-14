import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AppUser, UserRole } from './types';

const COOKIE_NAME = 'hfhope_user';

export async function getSessionUser(): Promise<AppUser | null> {
  const raw = cookies().get(COOKIE_NAME)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw)) as AppUser;
  } catch {
    return null;
  }
}

export async function requireRole(roles: UserRole[]) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  if (!roles.includes(user.role)) redirect('/login?forbidden=1');
  return user;
}

export const authCookieName = COOKIE_NAME;
