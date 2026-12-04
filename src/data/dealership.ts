export const DEALERSHIP = {
  name: 'Comercial Automotriz Rojas',
  shortName: 'Automotriz Rojas',
  monogram: 'AR',
  tagline: 'Selección certificada de camionetas 4x4, SUV y seminuevos en Melipilla',
  city: 'Melipilla',
  sector: 'Bollenar',
  region: 'Región Metropolitana, Chile',
  address: 'Av. Anselmo Alarcón 593, Bollenar, Melipilla',
  phoneDisplay: '+56 9 3331 8215',
  phoneSecondary: '+56 9 6421 7914',
  whatsappNumber: '56933318215',
  email: 'ventas@automotrizrojas.cl',
  hours: [
    { days: 'Lunes a Viernes', time: '09:00 – 18:00 hrs' },
    { days: 'Sábados', time: '09:00 – 13:00 hrs' },
    { days: 'Domingos y Festivos', time: 'Previa cita WhatsApp' },
  ],
  sellerId: 'CL-SELLER-2744',
  links: {
    maps: 'https://maps.app.goo.gl/Y25Kg8j1hXSQtBUh8',
    instagram: 'https://www.instagram.com/comercialautomotrizrojas/?hl=es-la',
    instagramHandle: '@comercialautomotrizrojas',
    chileautos:
      'https://www.chileautos.cl/vehiculos/?q=%28And.SellerId.CL-SELLER-2744._.Agencia.Automotriz%20Rojas.%29',
    yapo: 'https://www.yapo.cl/region-metropolitana/autos?q=automotriz+rojas',
  },
  metrics: [
    { value: '100%', label: 'Documentación al día y transferencia inmediata' },
    { value: '4 Canales', label: 'Web propia + Chileautos + Yapo + Instagram' },
    { value: '24 hrs', label: 'Pre-aprobación de crédito automotriz' },
    { value: 'Melipilla', label: 'Showroom propio en Av. Anselmo Alarcón' },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatCLP(value: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatKm(km: number): string {
  return `${new Intl.NumberFormat('es-CL').format(km)} km`;
}

export function estimateMonthlyPayment(price: number, downPaymentPct = 0.25, months = 48, monthlyRate = 0.0149): number {
  const principal = Math.max(0, price * (1 - downPaymentPct));
  if (principal === 0) return 0;
  const factor = (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round((principal * factor) / 1000) * 1000;
}
