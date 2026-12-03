import type { Location, Tag } from '@/config/locations';

/** Practical, conditional guidance attached to each area by tag. No local statistics or claims. */
export const tagConsiderations: Record<Tag, { title: string; body: string }> = {
  condo: {
    title: 'Condos and townhouse complexes',
    body: 'If you live in a condominium or a managed townhouse complex, exterior walls, hallways and balconies are often common elements. Check your corporation’s rules and get written permission before anything is mounted outside your unit. Inside your suite, cameras and alarm sensors are usually your choice.',
  },
  'older-homes': {
    title: 'Older homes and masonry',
    body: 'Brick, stone, stucco and plaster need different anchors and more care than drywall or vinyl siding. We confirm your mounting surfaces when quoting so the price and method are agreed in advance.',
  },
  lakeshore: {
    title: 'Homes near the water',
    body: 'Properties close to a lakeshore can be more exposed to wind, spray and blowing snow. We favour sheltered mounting spots where possible and check each device’s weather rating in the manufacturer’s specifications.',
  },
  rural: {
    title: 'Larger lots and rural properties',
    body: 'On bigger properties, the limiting factor is usually Wi-Fi coverage rather than the number of cameras. We test the signal at each proposed spot and explain realistic options before you buy more equipment.',
  },
  'detached-buildings': {
    title: 'Garages, sheds and outbuildings',
    body: 'Wi-Fi rarely reaches a detached garage, shed or barn on its own. Depending on distance and building materials, a mesh extender may help — or a camera on the house pointed at the outbuilding may be the simpler answer.',
  },
  snow: {
    title: 'Winter conditions',
    body: 'Cold weather generally shortens battery life, and every model has its own rated operating temperature. We mount battery devices where they can be reached safely for recharging and show you how to check battery levels in the app.',
  },
  rentals: {
    title: 'Rentals and shared homes',
    body: 'If you rent, get your landlord’s permission first. If you rent out part of your home, place cameras to protect entrances and shared outdoor areas without recording inside another household’s private space, and let tenants know where cameras are.',
  },
};

export function locationFaqs(l: Location) {
  const sample = l.communities.slice(0, 3).join(', ');
  return [
    {
      q: `Do you install security cameras and alarms in ${l.name}?`,
      a: `Yes. We install battery and wireless cameras, wireless burglar alarms and battery video doorbells throughout ${l.officialName}${sample ? `, including ${sample}` : ''}. Appointment availability is confirmed with your written quote.`,
    },
    {
      q: `Is there a travel charge for ${l.name}?`,
      a: 'It depends on your exact location and the size of the job. Any travel charge is listed in your written quote before you agree to anything.',
    },
    {
      q: `Do you have an office in ${l.name}?`,
      a: `No. We don’t have an office or staff based in ${l.name} — we travel to your home for each appointment. Please contact us by email or through the estimate form.`,
    },
    ...(l.extraFaqs ?? []),
    {
      q: 'Can you install equipment I already bought?',
      a: 'Yes. Tell us the brand and model in your estimate request. We’ll confirm it suits your home and Wi-Fi before the visit, then install, connect and test it.',
    },
  ];
}

export const metaDescriptionFor = (l: Location) => {
  const base = `Battery security cameras, wireless alarms and video doorbells installed in ${l.name}, Ontario${l.communities.length ? ` — ${l.communities.slice(0, 3).join(', ')} and nearby` : ''}. Written quotes; any travel charge stated up front.`;
  return base.length > 165 ? `${base.slice(0, 160).replace(/\s+\S*$/, '')}…` : base;
};
