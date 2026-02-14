import './globals.css';
import { ReactNode } from 'react';
import { getSessionUser } from '@/lib/auth';
import { AppNav } from '@/components/nav';
import { NotificationBell } from '@/components/notification-bell';

export const metadata = {
  title: 'Hack for Hope'
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const user = await getSessionUser();

  return (
    <html lang="fr">
      <body>
        <main className="mx-auto max-w-6xl space-y-4 p-4">
          <header className="flex flex-wrap items-center justify-between gap-3 card">
            <h1 className="text-xl font-bold text-primary">Hack for Hope</h1>
            {user ? (
              <>
                <AppNav user={user} />
                <div className="flex items-center gap-2">
                  <NotificationBell />
                  <span className="text-sm">{user.email} ({user.role})</span>
                </div>
              </>
            ) : <span className="text-sm">Connexion requise</span>}
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
