'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppUser } from '@/lib/types';

export function AppNav({ user }: { user: AppUser }) {
  const pathname = usePathname();
  const items = [
    { href: '/account', label: 'Compte', roles: ['LEVEL1', 'LEVEL2', 'LEVEL3'] },
    { href: '/report/new', label: 'Nouveau signalement', roles: ['LEVEL1'] },
    { href: '/report/mine', label: 'Mes signalements', roles: ['LEVEL1'] },
    { href: '/triage', label: 'Triage', roles: ['LEVEL2'] },
    { href: '/governance', label: 'Gouvernance', roles: ['LEVEL3'] }
  ].filter((item) => item.roles.includes(user.role));

  return (
    <nav className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className={`rounded px-3 py-2 text-sm ${pathname.startsWith(item.href) ? 'bg-primary text-white' : 'bg-white border'}`}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
