import PocketBase from 'pocketbase';

const pb = new PocketBase(process.env.PB_URL || 'http://127.0.0.1:8090');
await pb.admins.authWithPassword(process.env.PB_ADMIN_EMAIL || 'admin@hackforhope.local', process.env.PB_ADMIN_PASSWORD || 'admin123456');

const villages = [
  { name: 'Village A', region: 'Nord' },
  { name: 'Village B', region: 'Sud' }
];
for (const village of villages) {
  try { await pb.collection('villages').create(village); } catch {}
}

const users = [
  { email: 'level1@demo.local', password: 'Demo123456!', passwordConfirm: 'Demo123456!', name: 'Declarant Demo', role: 'LEVEL1', villageScope: 'Village A', programScope: 'Education' },
  { email: 'level2@demo.local', password: 'Demo123456!', passwordConfirm: 'Demo123456!', name: 'Analyste Demo', role: 'LEVEL2', villageScope: 'Village A', programScope: 'Protection' },
  { email: 'level3@demo.local', password: 'Demo123456!', passwordConfirm: 'Demo123456!', name: 'Gouvernance Demo', role: 'LEVEL3', villageScope: 'ALL', programScope: 'Global' }
];
for (const user of users) {
  try { await pb.collection('users').create(user); } catch {}
}

console.log('Seed complete');
