import PocketBase from 'pocketbase';

const pb = new PocketBase(process.env.PB_URL || 'http://127.0.0.1:8090');
await pb.admins.authWithPassword(process.env.PB_ADMIN_EMAIL || 'admin@hackforhope.local', process.env.PB_ADMIN_PASSWORD || 'admin123456');

const collections = [
  { name: 'villages', type: 'base', schema: [{ name: 'name', type: 'text', required: true }, { name: 'region', type: 'text' }] },
  { name: 'incidents', type: 'base', schema: [
    { name: 'createdBy', type: 'relation', options: { collectionId: '_pb_users_auth_', maxSelect: 1 } },
    { name: 'anonymous', type: 'bool' }, { name: 'villageId', type: 'text', required: true }, { name: 'incidentType', type: 'select', options: { values: ['sante','comportement','violence','negligence','autre'] } },
    { name: 'urgency', type: 'select', options: { values: ['low','med','high','critical'] } }, { name: 'description', type: 'text' },
    { name: 'childNameCipher', type: 'text' }, { name: 'abuserNameCipher', type: 'text' }, { name: 'childNameMasked', type: 'text' }, { name: 'abuserNameMasked', type: 'text' },
    { name: 'status', type: 'select', options: { values: ['pending','in_progress','false','closed'] } }, { name: 'severityScore', type: 'number' },
    { name: 'criticalKeywords', type: 'json' }, { name: 'priority', type: 'select', options: { values: ['green','orange','red'] } },
    { name: 'classification', type: 'text' }, { name: 'escalatedToLevel3', type: 'bool' }, { name: 'archived', type: 'bool' }
  ] },
  { name: 'attachments', type: 'base', schema: [{ name: 'incidentId', type: 'text' }, { name: 'file', type: 'file', options: { maxSelect: 1, maxSize: 8388608, mimeTypes: ['image/*','audio/*','video/*'] } }, { name: 'mime', type: 'text' }, { name: 'size', type: 'number' }, { name: 'uploader', type: 'text' }] },
  { name: 'confidential_reports', type: 'base', schema: [{ name: 'incidentId', type: 'text' }, { name: 'author', type: 'text' }, { name: 'content', type: 'text' }, { name: 'visibility', type: 'text' }] },
  { name: 'decisions', type: 'base', schema: [{ name: 'incidentId', type: 'text' }, { name: 'author', type: 'text' }, { name: 'decisionType', type: 'text' }, { name: 'notes', type: 'text' }, { name: 'sanctions', type: 'text' }, { name: 'followUp', type: 'text' }, { name: 'closedAt', type: 'date' }] },
  { name: 'procedure_steps', type: 'base', schema: [{ name: 'incidentId', type: 'text' }, { name: 'stepName', type: 'text' }, { name: 'dueDate', type: 'date' }, { name: 'completedAt', type: 'date' }, { name: 'uploadedTemplateFile', type: 'file', options: { maxSelect: 1 } }] },
  { name: 'activity_log', type: 'base', schema: [{ name: 'actorId', type: 'text' }, { name: 'actionType', type: 'text' }, { name: 'entityType', type: 'text' }, { name: 'entityId', type: 'text' }, { name: 'metadata', type: 'json' }] }
];

for (const c of collections) {
  try { await pb.collections.create(c); console.log('created', c.name); } catch { console.log('exists', c.name); }
}

console.log('Bootstrap complete');
