# CMS (Directus + Postgres)

## Levantar en el VPS
```bash
cd cms
cp .env.example .env        # completa DIRECTUS_SECRET, DB_PASSWORD, ADMIN_PASSWORD (openssl rand -hex 32)
docker compose up -d
```
Directus queda en `127.0.0.1:8055`. Publícalo con HTTPS vía reverse proxy, por ejemplo Caddy:
```
cms.automotrizrojas.cl {
  reverse_proxy 127.0.0.1:8055
}
```
Y ajusta `PUBLIC_URL` y `CORS_ORIGIN` en `.env`.

## Crear colección y migrar datos actuales
```bash
DIRECTUS_URL=https://cms.automotrizrojas.cl \
DIRECTUS_ADMIN_EMAIL=... DIRECTUS_ADMIN_PASSWORD=... \
npx tsx scripts/directus-setup.mjs --seed
```
Crea `vehicles`, abre lectura pública solo para `status = published` y sube los 8 autos con sus fotos. Es idempotente.

## Conectar Astro
Define `DIRECTUS_URL` (ver `.env.example`) en local y en Vercel. Sin esa variable el sitio usa `src/data/vehicles.ts`.

## Rebuild automático
Directus > Flows > nuevo Flow con trigger "Event Hook" (`items.create/update/delete` en `vehicles`) y operación "Webhook / Request URL" hacia el Deploy Hook de Vercel.
