# Hack for Hope – MVP prototype

Prototype full-web (Next.js + PocketBase) pour signalement et gestion d'incidents sensibles sur 3 niveaux hiérarchiques.

## Stack
- Frontend: Next.js App Router + TailwindCSS (structure shadcn-style components).
- Backend: PocketBase (auth, DB, fichiers, realtime).
- AI local: module rule-based `severityScore + criticalKeywords + priority`.

## Quick start (2 terminals)
1. **Backend PocketBase**
   ```bash
   docker compose up -d pocketbase
   ```
2. Ouvrir `http://127.0.0.1:8090/_/` et créer l'admin (`admin@hackforhope.local / admin123456` ou vos valeurs).
3. **Backend scripts**
   ```bash
   cd backend
   npm install
   npm run bootstrap
   npm run seed
   ```
4. **Frontend**
   ```bash
   cd frontend
   cp .env.example .env.local
   npm install
   npm run dev
   ```
5. Ouvrir `http://localhost:3000`.

## Demo accounts
- Level1: `level1@demo.local` / `Demo123456!`
- Level2: `level2@demo.local` / `Demo123456!`
- Level3: `level3@demo.local` / `Demo123456!`

## Pages MVP
- Public: `/login`, `/register`
- Level1: `/report/new`, `/report/mine`
- Level2: `/triage`, `/incidents/[id]`
- Level3: `/governance`, `/incidents/[id]/decision`
- Shared: `/account`

## Sécurité implémentée
- Auth locale PocketBase + RBAC par rôle en frontend (guards server + middleware).
- Chiffrement champ sensible (AES-256-GCM) côté serveur Next API:
  - `childNameCipher`, `abuserNameCipher` stockés chiffrés.
  - `childNameMasked`, `abuserNameMasked` stockés masqués pour level1.
- Upload sécurisé:
  - limite 8MB
  - types `image/*`, `audio/*`, `video/*`
- Journal d'audit `activity_log` créé sur actions critiques (create/classify/decision/reports/steps).

## Limites sécurité (transparence)
- Le contrôle RBAC est principalement implémenté dans l'application Next. Pour production, compléter avec **rules PocketBase par collection** côté backend.
- Bot/malware protection est basique (validation mime/size). Pour production: antivirus local (ClamAV) + rate-limit + WAF.
- Déchiffrement en SSR sur pages incident; renforcer avec API serveur dédiée et autorisations fines.

## Realtime
- Subscription PocketBase côté client (`NotificationBell`) pour alertes Level2 sur création/mise à jour incidents.

## AI/Data local
- `frontend/src/lib/ai.ts`:
  - extraction mots critiques via dictionnaire local,
  - score sévérité (0-100),
  - priorisation `green/orange/red`.
- Dashboard analytics Level3 (`/governance`) avec charts par village et statut.

## Tests / checks
```bash
cd frontend && npm run smoke
cd backend && npm run smoke
```

## How to demo in 3 minutes
1. Se connecter en `level1@demo.local`, créer un signalement avec texte contenant un mot critique (ex: "agression") + upload image.
2. Se connecter en `level2@demo.local`, ouvrir `/triage`: vérifier notification temps réel + score/priorité.
3. Ouvrir incident, classifier, ajouter rapport confidentiel et étape de procédure.
4. Se connecter en `level3@demo.local`, ouvrir `/governance`, visualiser analytics, finaliser décision et clôture.
