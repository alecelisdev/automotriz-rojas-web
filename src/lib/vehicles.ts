import { DEALERSHIP } from '../data/dealership';
import { VEHICLES as STATIC_VEHICLES, type Vehicle } from '../data/vehicles';

const DIRECTUS_URL = (import.meta.env.DIRECTUS_URL as string | undefined)?.replace(/\/$/, '');

interface DirectusVehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  version: string;
  year: number;
  km: number;
  price: number;
  financing_price: number;
  transmission: Vehicle['transmission'];
  fuel: Vehicle['fuel'];
  traction: Vehicle['traction'];
  category: Vehicle['category'];
  color: string;
  engine: string;
  owners: number;
  featured: boolean | null;
  badge: string | null;
  image: string | null;
  gallery: string[] | null;
  description: string | null;
  highlights: string[] | null;
  portals: Vehicle['portals'] | null;
}

// Autos cargados desde el formulario aún no están sincronizados con portales.
const UNSYNCED_PORTALS: Vehicle['portals'] = {
  chileautos: { synced: false, code: '—', url: DEALERSHIP.links.chileautos, lastSync: '—' },
  yapo: { synced: false, code: '—', url: DEALERSHIP.links.yapo, lastSync: '—' },
  instagram: { synced: false, format: 'Carrusel + Story', url: DEALERSHIP.links.instagram, lastSync: '—' },
};

/** URL de una foto en Directus con tamaño/formato optimizado. */
export function assetUrl(id: string, width = 1200): string {
  return `${DIRECTUS_URL}/assets/${id}?width=${width}&quality=80&format=webp`;
}

function toVehicle(d: DirectusVehicle): Vehicle {
  return {
    id: d.id,
    slug: d.slug,
    brand: d.brand,
    model: d.model,
    version: d.version,
    year: d.year,
    price: d.price,
    financingPrice: d.financing_price,
    km: d.km,
    transmission: d.transmission,
    fuel: d.fuel,
    traction: d.traction,
    category: d.category,
    color: d.color,
    engine: d.engine,
    owners: d.owners,
    featured: d.featured ?? false,
    badge: d.badge ?? undefined,
    image: d.image ? assetUrl(d.image) : '',
    gallery: (d.gallery?.length ? d.gallery : d.image ? [d.image] : []).map((id) => assetUrl(id)),
    description: d.description ?? '',
    highlights: d.highlights ?? [],
    portals: d.portals ?? UNSYNCED_PORTALS,
  };
}

let cache: Promise<Vehicle[]> | undefined;

/** Inventario publicado. Usa Directus si DIRECTUS_URL está definido; si no, los datos estáticos. */
export function getVehicles(): Promise<Vehicle[]> {
  if (!DIRECTUS_URL) return Promise.resolve(STATIC_VEHICLES);
  cache ??= (async () => {
    const params = new URLSearchParams({
      'filter[status][_eq]': 'published',
      sort: '-featured,-year',
      limit: '-1',
    });
    const res = await fetch(`${DIRECTUS_URL}/items/vehicles?${params}`);
    if (!res.ok) throw new Error(`Directus ${res.status}: ${await res.text()}`);
    const { data } = (await res.json()) as { data: DirectusVehicle[] };
    return data.map(toVehicle);
  })();
  return cache;
}

/** Imagen absoluta para feeds externos. */
export function absoluteImage(src: string, site = 'https://automotrizrojas.cl'): string {
  return /^https?:\/\//.test(src) ? src : `${site}${src}`;
}
