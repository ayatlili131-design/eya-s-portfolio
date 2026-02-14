# Backend PocketBase

## Start
```bash
docker compose up -d pocketbase
```

## Bootstrap
```bash
cd backend
npm install
npm run bootstrap
npm run seed
```

Admin credentials come from env:
- `PB_ADMIN_EMAIL`
- `PB_ADMIN_PASSWORD`
