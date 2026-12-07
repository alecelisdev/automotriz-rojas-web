import type { APIRoute } from 'astro';
import { DEALERSHIP } from '../../data/dealership';
import { getVehicles, absoluteImage } from '../../lib/vehicles';

export const GET: APIRoute = async () => {
  const VEHICLES = await getVehicles();
  const items = VEHICLES.map(
    (v) => `  <vehicle id="${v.id}" status="AVAILABLE">
    <seller_id>${DEALERSHIP.sellerId}</seller_id>
    <agency>${DEALERSHIP.shortName}</agency>
    <make>${v.brand}</make>
    <model>${v.model}</model>
    <version>${v.version}</version>
    <category>${v.category}</category>
    <year>${v.year}</year>
    <price currency="CLP">${v.price}</price>
    <financing_price currency="CLP">${v.financingPrice}</financing_price>
    <mileage unit="KM">${v.km}</mileage>
    <transmission>${v.transmission}</transmission>
    <fuel>${v.fuel}</fuel>
    <traction>${v.traction}</traction>
    <color>${v.color}</color>
    <location region="RM" commune="${DEALERSHIP.city}" sector="${DEALERSHIP.sector}" />
    <image_url>${absoluteImage(v.image)}</image_url>
    <detail_url>https://automotrizrojas.cl/vehiculo/${v.slug}</detail_url>
    <whatsapp>+${DEALERSHIP.whatsappNumber}</whatsapp>
  </vehicle>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<inventory_feed seller_id="${DEALERSHIP.sellerId}" dealership="${DEALERSHIP.name}" total="${VEHICLES.length}">
${items}
</inventory_feed>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
