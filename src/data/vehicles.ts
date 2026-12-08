import { DEALERSHIP } from './dealership';

export type VehicleCategory = 'Camioneta' | 'SUV' | 'Sedán' | 'Hatchback';
export type PortalName = 'web' | 'chileautos' | 'yapo' | 'instagram';

export interface VehiclePortalSync {
  chileautos: {
    synced: boolean;
    code: string;
    url: string;
    lastSync: string;
  };
  yapo: {
    synced: boolean;
    code: string;
    url: string;
    lastSync: string;
  };
  instagram: {
    synced: boolean;
    format: 'Reel + Carrusel' | 'Carrusel + Story';
    url: string;
    lastSync: string;
  };
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  version: string;
  year: number;
  price: number;
  financingPrice: number;
  km: number;
  transmission: 'Automática' | 'Manual';
  fuel: 'Diésel' | 'Bencina';
  traction: '4x4' | '4x2';
  category: VehicleCategory;
  color: string;
  engine: string;
  owners: number;
  featured?: boolean;
  badge?: string;
  image: string;
  /** Fotos adicionales (incluye la portada como primera). Opcional en datos estáticos. */
  gallery?: string[];
  description: string;
  highlights: string[];
  portals: VehiclePortalSync;
}

export const VEHICLES: Vehicle[] = [
  {
    id: 'AR-2023-HILUX-SRV',
    slug: 'toyota-hilux-2023-srv-4x4',
    brand: 'Toyota',
    model: 'Hilux',
    version: '2.8 SRV Diésel 4x4',
    year: 2023,
    price: 24990000,
    financingPrice: 23990000,
    km: 38000,
    transmission: 'Automática',
    fuel: 'Diésel',
    traction: '4x4',
    category: 'Camioneta',
    color: 'Gris Grafito Metálico',
    engine: '2.8L Turbo Diésel · 204 HP',
    owners: 1,
    featured: true,
    badge: 'Destacada 4x4',
    image: '/images/vehicles/hilux-2023-srv.jpg',
    description:
      'Unidad impecable de único dueño con mantenciones al día. Equipada con selector electrónico 4x4, control de estabilidad, pantalla táctil con Apple CarPlay/Android Auto y cámara de retroceso. Lista para trabajo exigente o ruta familiar.',
    highlights: [
      'Único dueño · 38.000 km reales',
      'Tracción 4x4 con bloqueo de diferencial',
      'Cámara de retroceso y sensores',
      'Mantenciones timbradas y permiso al día',
      'Recibimos vehículo en parte de pago',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274401',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984120',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Reel + Carrusel',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Hoy 14:20',
      },
    },
  },
  {
    id: 'AR-2022-BMW-218I',
    slug: 'bmw-218i-2022-gran-coupe',
    brand: 'BMW',
    model: '218i',
    version: '1.5 Gran Coupé Dynamic Plus',
    year: 2022,
    price: 19990000,
    financingPrice: 18990000,
    km: 81000,
    transmission: 'Automática',
    fuel: 'Bencina',
    traction: '4x2',
    category: 'Sedán',
    color: 'Gris Mineral',
    engine: '1.5L TwinPower Turbo · 140 HP',
    owners: 2,
    featured: true,
    badge: 'Línea Ejecutiva',
    image: '/images/vehicles/bmw-218i-2022.jpg',
    description:
      'Silueta deportiva de cuatro puertas sin marco, cockpit digital BMW Live Cockpit, modos de conducción Eco Pro / Comfort / Sport y sensores perimetrales. Excelente rendimiento en carretera con toda la presencia de la serie 2.',
    highlights: [
      'Transmisión Steptronic 7 velocidades',
      'BMW Live Cockpit digital + CarPlay inalámbrico',
      'Asientos deportivos y volante multifunción M',
      'Faros Full LED y llantas aleación 17"',
      'Crédito automotriz desde 20% de pie',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274402',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984135',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Reel + Carrusel',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Hoy 12:10',
      },
    },
  },
  {
    id: 'AR-2022-HYUNDAI-TUCSON',
    slug: 'hyundai-tucson-2022-gls-at',
    brand: 'Hyundai',
    model: 'Tucson',
    version: '2.0 GLS Automática',
    year: 2022,
    price: 17490000,
    financingPrice: 16590000,
    km: 46000,
    transmission: 'Automática',
    fuel: 'Bencina',
    traction: '4x2',
    category: 'SUV',
    color: 'Plata Titanio',
    engine: '2.0L Smartstream · 154 HP',
    owners: 1,
    featured: true,
    badge: 'Bajo Kilometraje',
    image: '/images/vehicles/tucson-2022-gls.jpg',
    description:
      'Nueva generación Tucson con parrilla paramétrica LED, habitáculo amplio para cinco pasajeros y maletero de gran capacidad. Conducción suave, climatizador bi-zona y asistencias de seguridad activa.',
    highlights: [
      '46.000 km · Único dueño',
      'Luces diurnas LED integradas en parrilla',
      '6 Airbags + Control de estabilidad ESC',
      'Pantalla 8" con conectividad total',
      'Transferencia digital en el acto',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274403',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984148',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Carrusel + Story',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Ayer 18:45',
      },
    },
  },
  {
    id: 'AR-2021-HILUX-DX',
    slug: 'toyota-hilux-2021-dx-diesel',
    brand: 'Toyota',
    model: 'Hilux',
    version: '2.4 DX Diésel 4x2',
    year: 2021,
    price: 14990000,
    financingPrice: 14290000,
    km: 100000,
    transmission: 'Manual',
    fuel: 'Diésel',
    traction: '4x2',
    category: 'Camioneta',
    color: 'Blanco Perlado',
    engine: '2.4L Turbo Diésel · 148 HP',
    owners: 1,
    badge: 'IVA Facturable',
    image: '/images/vehicles/hilux-2021-dx.jpg',
    description:
      'La aliada indiscutida para faena, agro y empresa en la zona de Melipilla. Chasis reforzado, mecánica confiable Toyota, pick-up con cubre pickup instalado y excelente consumo diésel.',
    highlights: [
      'Motor 2.4 Turbo Diésel de bajo consumo',
      'Ideal para empresa o trabajo agrícola',
      'Aire acondicionado y alza vidrios eléctricos',
      '7 Airbags de serie + frenos ABS/EBD',
      'Evaluación inmediata para crédito pyme',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274404',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984160',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Carrusel + Story',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Ayer 15:30',
      },
    },
  },
  {
    id: 'AR-2022-RAM-700',
    slug: 'ram-700-2022-slt-doble-cabina',
    brand: 'RAM',
    model: '700',
    version: '1.3 SLT Cabina Doble',
    year: 2022,
    price: 10490000,
    financingPrice: 9890000,
    km: 62000,
    transmission: 'Manual',
    fuel: 'Bencina',
    traction: '4x2',
    category: 'Camioneta',
    color: 'Gris Acero',
    engine: '1.3L Firefly · 99 HP',
    owners: 1,
    badge: 'Rendidora',
    image: '/images/vehicles/ram-700-2022.jpg',
    description:
      'Versatilidad urbana y capacidad de carga real de hasta 650 kg con bajo costo de mantención. Doble cabina cómoda, sistema E-Locker de tracción asistida y radio multimedia con cámara.',
    highlights: [
      '62.000 km · Rendimiento mixto destacado',
      'Capacidad de carga 650 kg + lona marítima',
      'Control de tracción TC+ para caminos de tierra',
      'Cámara de retroceso y sensores traseros',
      'Pie desde 20% con financiamiento directo',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274405',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984172',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Carrusel + Story',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Hace 2 días',
      },
    },
  },
  {
    id: 'AR-2020-CHEVROLET-DMAX',
    slug: 'chevrolet-dmax-2020-diesel-4x4',
    brand: 'Chevrolet',
    model: 'D-Max',
    version: '2.5 Diésel 4x4',
    year: 2020,
    price: 9990000,
    financingPrice: 9490000,
    km: 246000,
    transmission: 'Manual',
    fuel: 'Diésel',
    traction: '4x4',
    category: 'Camioneta',
    color: 'Rojo Carmesí',
    engine: '2.5L Turbo Diésel · 136 HP',
    owners: 2,
    badge: 'Oportunidad 4x4',
    image: '/images/vehicles/dmax-2020-4x4.jpg',
    description:
      'Camioneta 4x4 robusta de mecánica probada y repuestos económicos en todo Chile. Revisada mecánicamente en nuestro taller, neumáticos con excelente vida útil y documentos totalmente al día.',
    highlights: [
      'Tracción 4x4 operativa y probada en ruta',
      'Revisión técnica y permiso de circulación al día',
      'Barra antivuelco y pisaderas laterales',
      'Excelente precio de entrada para 4x4 diésel',
      'Disponible para prueba de manejo en Melipilla',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274406',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984188',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Carrusel + Story',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Hace 3 días',
      },
    },
  },
  {
    id: 'AR-2021-MG-ZS',
    slug: 'mg-zs-2021-comfort-at',
    brand: 'MG',
    model: 'ZS',
    version: '1.5 Comfort Automática',
    year: 2021,
    price: 8990000,
    financingPrice: 8490000,
    km: 50000,
    transmission: 'Automática',
    fuel: 'Bencina',
    traction: '4x2',
    category: 'SUV',
    color: 'Azul Zafiro',
    engine: '1.5L VTi-Tech · 114 HP',
    owners: 1,
    badge: 'Cuota Accesible',
    image: '/images/vehicles/mg-zs-2021.jpg',
    description:
      'SUV compacta con diseño moderno, excelente despeje del suelo y equipamiento sobresaliente por su rango de precio. Solo 50.000 km, caja automática suave e interior impecable.',
    highlights: [
      '50.000 km reales · Un dueño',
      'Caja automática + control crucero',
      'Pantalla táctil 8" con Apple CarPlay',
      'Sensores y cámara de retroceso',
      'Excelente alternativa familiar urbana',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274407',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984204',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Reel + Carrusel',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Hace 3 días',
      },
    },
  },
  {
    id: 'AR-2015-SUZUKI-SWIFT',
    slug: 'suzuki-swift-2015-gls',
    brand: 'Suzuki',
    model: 'Swift',
    version: '1.2 GLS 4x2',
    year: 2015,
    price: 7500000,
    financingPrice: 7100000,
    km: 131000,
    transmission: 'Manual',
    fuel: 'Bencina',
    traction: '4x2',
    category: 'Hatchback',
    color: 'Blanco Ártico',
    engine: '1.2L VVT · 94 HP',
    owners: 2,
    badge: 'Económico',
    image: '/images/vehicles/swift-2015-gls.jpg',
    description:
      'Uno de los hatchbacks más confiables y rendidores del mercado chileno. Motor japonés 1.2 de bajo consumo, mantenciones económicas y reventa asegurada.',
    highlights: [
      'Consumo sobresaliente hasta 18 km/l en carretera',
      'Aire acondicionado y mandos al volante',
      'Doble airbag + frenos ABS',
      'Llantas de aleación originales Suzuki',
      'Sin multas ni prendas · entrega inmediata',
    ],
    portals: {
      chileautos: {
        synced: true,
        code: 'CL-AD-274408',
        url: DEALERSHIP.links.chileautos,
        lastSync: 'Hace 4 min',
      },
      yapo: {
        synced: true,
        code: 'YP-984219',
        url: DEALERSHIP.links.yapo,
        lastSync: 'Hace 4 min',
      },
      instagram: {
        synced: true,
        format: 'Carrusel + Story',
        url: DEALERSHIP.links.instagram,
        lastSync: 'Hace 4 días',
      },
    },
  },
];
