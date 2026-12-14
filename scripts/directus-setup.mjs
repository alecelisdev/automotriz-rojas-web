// Crea la colección `vehicles` en Directus, abre lectura pública y (opcional) siembra
// los datos de src/data/vehicles.ts subiendo las fotos de public/images/vehicles.
//
//   DIRECTUS_URL=http://localhost:8055 DIRECTUS_ADMIN_EMAIL=... DIRECTUS_ADMIN_PASSWORD=... \
//   pnpm dlx tsx scripts/directus-setup.mjs [--seed]
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const URL_BASE = (process.env.DIRECTUS_URL ?? 'http://localhost:8055').replace(/\/$/, '');
const { DIRECTUS_ADMIN_EMAIL: email, DIRECTUS_ADMIN_PASSWORD: password } = process.env;
if (!email || !password) throw new Error('Define DIRECTUS_ADMIN_EMAIL y DIRECTUS_ADMIN_PASSWORD');

// Policy "Public" fija en Directus 11
const PUBLIC_POLICY = 'abf8a154-5b1c-4a46-ac9c-7300570f4f17';

let token;
async function api(method, route, body, { raw = false, ok404 = false } = {}) {
  const res = await fetch(`${URL_BASE}${route}`, {
    method,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body && !raw && { 'Content-Type': 'application/json' }),
    },
    body: raw ? body : body && JSON.stringify(body),
  });
  if (ok404 && res.status === 404) return null;
  if (!res.ok) throw new Error(`${method} ${route} -> ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : (await res.json()).data;
}

const dropdown = (choices) => ({
  interface: 'select-dropdown',
  options: { choices: choices.map((c) => ({ text: c, value: c })) },
});
const f = (field, type, meta = {}, schema = {}) => ({
  field,
  type,
  meta: { interface: 'input', ...meta },
  schema,
});

const fields = [
  f('id', 'string', { interface: 'input', note: 'Código interno, ej. AR-2023-HILUX-SRV' }, { is_primary_key: true, length: 64 }),
  f('status', 'string', { ...dropdown(['published', 'draft', 'archived']), width: 'half' }, { default_value: 'draft', is_nullable: false }),
  f('slug', 'string', { width: 'half', note: 'URL: /vehiculo/<slug>' }, { is_unique: true, is_nullable: false }),
  f('brand', 'string', { width: 'half' }),
  f('model', 'string', { width: 'half' }),
  f('version', 'string'),
  f('year', 'integer', { width: 'half' }),
  f('km', 'integer', { width: 'half' }),
  f('price', 'integer', { width: 'half', note: 'CLP' }),
  f('financing_price', 'integer', { width: 'half', note: 'CLP' }),
  f('transmission', 'string', { ...dropdown(['Automática', 'Manual']), width: 'third' }),
  f('fuel', 'string', { ...dropdown(['Diésel', 'Bencina']), width: 'third' }),
  f('traction', 'string', { ...dropdown(['4x4', '4x2']), width: 'third' }),
  f('category', 'string', { ...dropdown(['Camioneta', 'SUV', 'Sedán', 'Hatchback']), width: 'half' }),
  f('color', 'string', { width: 'half' }),
  f('engine', 'string', { width: 'half' }),
  f('owners', 'integer', { width: 'half' }),
  f('featured', 'boolean', { interface: 'boolean', width: 'half' }, { default_value: false }),
  f('badge', 'string', { width: 'half', note: 'Etiqueta opcional, ej. "Destacada 4x4"' }),
  f('image', 'uuid', { interface: 'file-image', special: ['file'], note: 'Foto principal' }),
  f('description', 'text', { interface: 'input-multiline' }),
  f('highlights', 'json', { interface: 'tags', special: ['cast-json'], note: 'Puntos destacados (uno por etiqueta)' }),
  f('portals', 'json', { interface: 'input-code', special: ['cast-json'], options: { language: 'json' }, note: 'Estado de sincronización con Chileautos / Yapo / Instagram' }),
];

async function setup() {
  token = (await api('POST', '/auth/login', { email, password })).access_token;

  const existing = await api('GET', '/collections/vehicles', null, { ok404: true }).catch(() => null);
  if (existing) {
    console.log('· colección vehicles ya existe, se omite creación');
  } else {
    await api('POST', '/collections', {
      collection: 'vehicles',
      meta: { icon: 'directions_car', note: 'Inventario de vehículos', archive_field: 'status', archive_value: 'archived', unarchive_value: 'draft' },
      schema: {},
      fields,
    });
    await api('POST', '/relations', {
      collection: 'vehicles',
      field: 'image',
      related_collection: 'directus_files',
      schema: { on_delete: 'SET NULL' },
    });
    console.log('✓ colección vehicles creada');
  }

  // Campos agregados después de la primera versión (idempotente)
  const have = new Set((await api('GET', '/fields/vehicles')).map((x) => x.field));
  const extra = [
    f('plate', 'string', { width: 'half', note: 'Patente. Interna: no se expone en la API pública' }),
    f('date_created', 'timestamp', { interface: 'datetime', special: ['date-created'], readonly: true, hidden: true }),
    f('gallery', 'json', { interface: 'tags', special: ['cast-json'], note: 'IDs de archivos de la galería, en orden (el primero es la portada)' }),
  ];
  for (const fld of extra) {
    if (!have.has(fld.field)) {
      await api('POST', '/fields/vehicles', fld);
      console.log(`✓ campo ${fld.field}`);
    }
  }

  // Lectura pública: solo autos publicados y sin campos internos (patente)
  const publicFields = [...fields, ...extra].map((x) => x.field).filter((x) => x !== 'plate');
  const old = await api('GET', `/permissions?filter[policy][_eq]=${PUBLIC_POLICY}&limit=-1`);
  for (const p of old.filter((p) => ['vehicles', 'directus_files'].includes(p.collection))) {
    await api('DELETE', `/permissions/${p.id}`);
  }
  await api('POST', '/permissions', { policy: PUBLIC_POLICY, collection: 'vehicles', action: 'read', fields: publicFields, permissions: { status: { _eq: 'published' } } });
  await api('POST', '/permissions', { policy: PUBLIC_POLICY, collection: 'directus_files', action: 'read', fields: ['*'], permissions: {} });
  console.log('✓ permisos de lectura pública (sin patente)');

  // Rol "Vendedor": gestiona vehículos y fotos desde la pantalla /administrar, sin acceso al panel de Directus
  const roles = await api('GET', '/roles?filter[name][_eq]=Vendedor');
  if (!roles.length) {
    const policy = await api('POST', '/policies', { name: 'Vendedor', icon: 'sell', admin_access: false, app_access: false });
    for (const collection of ['vehicles', 'directus_files']) {
      for (const action of ['create', 'read', 'update', 'delete']) {
        await api('POST', '/permissions', { policy: policy.id, collection, action, fields: ['*'], permissions: {}, validation: {} });
      }
    }
    const role = await api('POST', '/roles', { name: 'Vendedor', icon: 'sell', description: 'Carga y edita autos desde la web' });
    await api('POST', '/access', { role: role.id, policy: policy.id });
    console.log('✓ rol Vendedor');
  }
}

async function seed() {
  const { VEHICLES } = await import('../src/data/vehicles.ts');
  for (const v of VEHICLES) {
    const exists = await api('GET', `/items/vehicles/${v.id}`, null, { ok404: true }).catch(() => null);
    if (exists) { console.log(`· ${v.id} ya existe`); continue; }

    const file = path.resolve('public', v.image.replace(/^\//, ''));
    const form = new FormData();
    form.append('title', `${v.brand} ${v.model} ${v.year}`);
    form.append('file', new Blob([await readFile(file)], { type: 'image/jpeg' }), path.basename(file));
    const uploaded = await api('POST', '/files', form, { raw: true });

    await api('POST', '/items/vehicles', {
      id: v.id, status: 'published', slug: v.slug, brand: v.brand, model: v.model, version: v.version,
      year: v.year, km: v.km, price: v.price, financing_price: v.financingPrice,
      transmission: v.transmission, fuel: v.fuel, traction: v.traction, category: v.category,
      color: v.color, engine: v.engine, owners: v.owners, featured: !!v.featured, badge: v.badge ?? null,
      image: uploaded.id, description: v.description, highlights: v.highlights, portals: v.portals,
    });
    console.log(`✓ ${v.id}`);
  }
}

await setup();
if (process.argv.includes('--seed')) await seed();
