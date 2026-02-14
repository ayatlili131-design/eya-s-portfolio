import { requireRole } from '@/lib/auth';

export default async function AccountPage() {
  const user = await requireRole(['LEVEL1', 'LEVEL2', 'LEVEL3']);

  return (
    <section className="card">
      <h2 className="text-lg font-semibold">Mon compte</h2>
      <p>Nom: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Rôle: {user.role}</p>
      <form action="/api/auth/logout" method="post" className="mt-4">
        <button className="rounded bg-secondary px-3 py-2 text-white">Se déconnecter</button>
      </form>
    </section>
  );
}
