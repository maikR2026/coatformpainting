/**
 * PRICING CONFIGURATION — edit prices here and nowhere else.
 *
 * All amounts are provisional LABOUR prices in Canadian dollars. They exclude
 * equipment and applicable tax (HST). Public pricing stays hidden until
 * `published` is set to true by the owner.
 */

export const pricing = {
  /** Show dollar amounts publicly? Keep false until the owner confirms the prices. */
  published: false,
  currency: 'CAD',
  taxNote: 'plus applicable tax',

  cameras: {
    first: 149, // first battery/wireless camera
    additional: 79, // each additional camera on the same visit
  },
  doorbell: {
    standalone: 149, // battery doorbell on its own visit
    addOn: 79, // battery doorbell added to another installation
  },
  alarm: {
    starter: 249,
    extraContactSensor: 20,
    extraMotionSensor: 30,
    extraKeypad: 49,
    /** What the starter installation covers. */
    starterIncludes: { panels: 1, keypads: 1, contactSensors: 4, motionSensors: 1 },
  },
  troubleshooting: {
    firstHour: 149, // visit including the first hour
    additionalHourly: 85, // additional approved time, per hour
  },
} as const;

export const includedInStandardInstall = [
  'Standard mounting screws, anchors and fasteners',
  'Setup in the manufacturer’s app or on the alarm panel',
  'Connection to your existing Wi-Fi network (where the device supports it)',
  'Testing of every device we install',
  'A walkthrough of how to use, arm, view and adjust the system',
];

export const pricingAssumptions = [
  {
    title: 'Equipment is extra',
    body: 'Prices cover labour only. Cameras, doorbells, panels, sensors, batteries and accessories are not included, whether you supply them or we quote them separately.',
  },
  {
    title: 'Compatible equipment',
    body: 'Devices must be compatible with each other and with your phone, app and network. If something is incompatible, we will tell you before we start rather than force it to work.',
  },
  {
    title: 'Working Wi-Fi where needed',
    body: 'Wireless cameras and doorbells need a usable Wi-Fi signal at each mounting spot. Improving coverage (for example, adding a mesh point) is quoted separately.',
  },
  {
    title: 'Safe, reasonable access',
    body: 'Prices assume mounting heights reachable with a standard ladder and safe footing. Steep roofs, very high peaks or difficult access may change the price or require a different approach.',
  },
  {
    title: 'Ordinary mounting surfaces',
    body: 'Drywall, wood and vinyl siding are standard. Brick, stone, stucco and metal may need special anchors or extra time and are confirmed in your quote.',
  },
  {
    title: 'No wiring, electrical or repair work',
    body: 'These prices are for battery and wireless equipment. Running cables, electrical work, and repairs to walls, trim or siding are not included.',
  },
  {
    title: 'Travel',
    body: 'Any travel charge for your area is stated in your written quote before you agree to anything.',
  },
  {
    title: 'Subscriptions are separate',
    body: 'Cloud recording plans, app subscriptions and any monitoring service are between you and the provider. They are never included in our installation price.',
  },
];

// ---------------------------------------------------------------------------
// Calculator — used by the pricing page and covered by unit tests.
// ---------------------------------------------------------------------------

export type InstallSelection = {
  cameras?: number;
  doorbell?: boolean;
  alarmStarter?: boolean;
  extraContactSensors?: number;
  extraMotionSensors?: number;
  extraKeypads?: number;
};

export type LineItem = { label: string; quantity: number; unit: number; total: number };

const whole = (n: number | undefined) => Math.max(0, Math.floor(Number.isFinite(n) ? (n as number) : 0));

/** Labour estimate for a single visit. Equipment and tax are always excluded. */
export function calculateLabour(sel: InstallSelection): { items: LineItem[]; total: number } {
  const items: LineItem[] = [];
  const cameras = whole(sel.cameras);
  const alarm = Boolean(sel.alarmStarter);
  const p = pricing;

  if (cameras > 0) {
    items.push({ label: 'First camera', quantity: 1, unit: p.cameras.first, total: p.cameras.first });
    if (cameras > 1) {
      const n = cameras - 1;
      items.push({ label: 'Additional camera', quantity: n, unit: p.cameras.additional, total: n * p.cameras.additional });
    }
  }

  if (alarm) {
    items.push({ label: 'Wireless alarm starter installation', quantity: 1, unit: p.alarm.starter, total: p.alarm.starter });
    const extras: [string, number, number][] = [
      ['Extra contact sensor', whole(sel.extraContactSensors), p.alarm.extraContactSensor],
      ['Extra motion sensor', whole(sel.extraMotionSensors), p.alarm.extraMotionSensor],
      ['Additional keypad', whole(sel.extraKeypads), p.alarm.extraKeypad],
    ];
    for (const [label, qty, unit] of extras) if (qty > 0) items.push({ label, quantity: qty, unit, total: qty * unit });
  }

  if (sel.doorbell) {
    // A doorbell is discounted only when it joins another installation on the same visit.
    const addOn = cameras > 0 || alarm;
    const unit = addOn ? p.doorbell.addOn : p.doorbell.standalone;
    items.push({ label: addOn ? 'Battery doorbell (added to installation)' : 'Battery doorbell installation', quantity: 1, unit, total: unit });
  }

  return { items, total: items.reduce((sum, i) => sum + i.total, 0) };
}

/**
 * Troubleshooting labour: the visit includes the first hour; time beyond that
 * is charged at the hourly rate only once the customer approves it.
 * (How partial hours are billed is not yet decided — see the launch checklist.)
 */
export function calculateTroubleshooting(approvedHours: number): number {
  const h = Math.max(1, Number.isFinite(approvedHours) ? approvedHours : 1);
  return pricing.troubleshooting.firstHour + (h - 1) * pricing.troubleshooting.additionalHourly;
}

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(n);
