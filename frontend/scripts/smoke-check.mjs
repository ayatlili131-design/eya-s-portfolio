import fs from 'fs';

const required = [
  'src/app/(auth)/login/page.tsx',
  'src/app/report/new/page.tsx',
  'src/app/triage/page.tsx',
  'src/app/governance/page.tsx'
];

const missing = required.filter((file) => !fs.existsSync(new URL(`../${file}`, import.meta.url)));
if (missing.length) {
  console.error('Missing critical files:', missing);
  process.exit(1);
}
console.log('Smoke check passed.');
