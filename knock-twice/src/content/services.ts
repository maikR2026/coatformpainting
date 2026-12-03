import type { ServiceSlug } from '@/config/services';

export type Faq = { q: string; a: string };

export type ServiceContent = {
  slug: ServiceSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  whoFor: string[];
  includes: string[];
  process: { title: string; body: string }[];
  goodToKnow: { title: string; body: string }[];
  notIncluded: string[];
  faqs: Faq[];
  related: ServiceSlug[];
  /** Which pricing rows apply (rendered only when pricing is published). */
  priceKeys: ('cameras' | 'doorbell' | 'alarm' | 'troubleshooting')[];
  illustration: 'camera' | 'alarm' | 'doorbell' | 'toolkit' | 'support';
};

export const serviceContent: Record<ServiceSlug, ServiceContent> = {
  'security-camera-installation': {
    slug: 'security-camera-installation',
    metaTitle: 'Security Camera Installation in Toronto & the GTA',
    metaDescription:
      'Battery and wireless home security camera installation across Toronto, the GTA and nearby communities. Placement advice, careful mounting, app setup and a walkthrough.',
    eyebrow: 'Security cameras',
    h1: 'Security camera installation, planned around your home',
    lead:
      'We install battery and wireless cameras where they will actually be useful — covering your doors, driveway and yard — then set them up on your phone and show you how to use them.',
    whoFor: [
      'You want to see who is at the door or in the driveway, from anywhere',
      'You bought cameras but don’t want to climb a ladder or fight with the app',
      'You are not sure how many cameras you need, or where they should go',
    ],
    includes: [
      'A short conversation about what you want to see and why',
      'Wi-Fi signal check at each proposed mounting spot',
      'Mounting with standard hardware, angled for useful views',
      'Setup in the manufacturer’s app, including motion zones and notifications',
      'A recording walkthrough: live view, clips, sharing access with family',
    ],
    process: [
      { title: 'Plan the views', body: 'We agree on what each camera should cover — the front step, the driveway, the side gate — and avoid pointing at neighbours’ windows or the street where you don’t need to.' },
      { title: 'Check the signal', body: 'Wireless cameras are only as good as their connection. We test Wi-Fi at each spot before drilling anything.' },
      { title: 'Mount and connect', body: 'We mount at a height that is hard to tamper with but still easy to recharge, then pair each camera with your app and network.' },
      { title: 'Tune and teach', body: 'We set motion zones and sensitivity to reduce false alerts, and walk you through viewing, saving and sharing footage.' },
    ],
    goodToKnow: [
      { title: 'Battery life varies', body: 'How often you recharge depends on the model, the amount of motion, settings and temperature. Cold weather usually shortens battery life.' },
      { title: 'Recording may need a plan', body: 'Some cameras store clips locally; others need a paid cloud subscription to save video. We explain your model’s options — subscriptions are between you and the manufacturer.' },
      { title: 'Respect privacy', body: 'Cameras should focus on your own property. We help you aim and mask views so you are not recording neighbours’ yards or windows more than necessary.' },
    ],
    notIncluded: [
      'Cameras, mounts, solar panels and batteries (equipment is separate)',
      'Running cables or wired/PoE camera systems',
      'Electrical work or new outlets',
      'Cloud storage or app subscriptions',
    ],
    faqs: [
      { q: 'How many cameras do I need?', a: 'Most homes start with the main entrance and the driveway, then add a back door or side gate if needed. Tell us what you want to see and we’ll suggest the fewest cameras that cover it.' },
      { q: 'Do you install wired cameras?', a: 'Not at the moment. We focus on battery and wireless cameras, which don’t need cables run through walls. If that changes, we’ll update this page.' },
      { q: 'Can you install cameras I already bought?', a: 'Yes — that’s one of our core services. We’ll check the model is suitable for where you want it, and let you know before we start if something won’t work well.' },
      { q: 'Will my cameras keep recording if the internet goes down?', a: 'It depends on the model. Some keep recording to local storage and upload later; many need the internet to save clips or send alerts. See our guide on outages for details.' },
    ],
    related: ['video-doorbell-installation', 'customer-owned-equipment-installation', 'troubleshooting-and-support'],
    priceKeys: ['cameras', 'doorbell'],
    illustration: 'camera',
  },
  'wireless-alarm-installation': {
    slug: 'wireless-alarm-installation',
    metaTitle: 'Wireless Burglar Alarm Installation in Toronto & the GTA',
    metaDescription:
      'Wireless alarm installation: panels, keypads, door and window contacts and motion sensors, tested zone by zone and explained in plain language. Toronto, GTA and nearby.',
    eyebrow: 'Wireless alarms',
    h1: 'Wireless burglar alarms, installed and explained clearly',
    lead:
      'A wireless intrusion alarm tells you when a door or window opens or someone moves inside while the system is armed. We install the panel, keypad and sensors, test every zone, and make sure everyone at home knows how to arm and disarm it.',
    whoFor: [
      'You want to know if a door or window is opened while you are out or asleep',
      'You want an alarm without opening walls to run wires',
      'You own an alarm kit and want it installed and set up properly',
    ],
    includes: [
      'Placement plan for the panel or base station, keypad and sensors',
      'Mounting door/window contacts and motion sensors',
      'Naming each sensor so alerts make sense (“Back door”, “Basement window”)',
      'Zone-by-zone testing with you present',
      'A walkthrough: arming modes, entry delays, app alerts and what to do on a false alarm',
    ],
    process: [
      { title: 'Choose what to protect', body: 'Usually every exterior door, plus easily reached windows and a motion sensor in the main path through the house.' },
      { title: 'Place the panel and keypad', body: 'The keypad goes near the entry you use most. The panel or base station goes somewhere central with good signal to each sensor.' },
      { title: 'Install and name sensors', body: 'Each contact and motion sensor is mounted, paired and named clearly so alerts tell you exactly what happened.' },
      { title: 'Test and practise', body: 'We test each zone, then practise arming and disarming with you. You set your own codes — we never need to know them.' },
    ],
    goodToKnow: [
      { title: 'An alarm is not monitoring', body: 'A self-monitored alarm sends alerts to your phone and sounds a siren. Professional monitoring — where a monitoring centre responds — is a separate service with its own contract. We do not currently offer monitoring.' },
      { title: 'Pets and motion sensors', body: 'Some motion sensors are designed to reduce false alarms from pets, within limits set by the manufacturer. We position sensors with your pets in mind.' },
      { title: 'Never share your codes', body: 'We will never ask for your alarm code or account password. You enter them yourself during setup.' },
    ],
    notIncluded: [
      'The alarm equipment itself',
      'Professional monitoring contracts or fees',
      'Hard-wired alarm systems or electrical work',
      'Repairs to doors, frames or windows needed for a sensor to fit',
    ],
    faqs: [
      { q: 'What does the starter installation include?', a: 'One compatible panel or base station, one keypad, four door/window contact sensors and one motion sensor. Extra sensors and keypads can be added on the same visit.' },
      { q: 'Will a wireless alarm work during a power outage?', a: 'Many panels have a backup battery, and sensors run on their own batteries. How long it lasts — and whether alerts still reach your phone without internet — depends on the system. Some offer cellular backup. We’ll explain what your system does.' },
      { q: 'Can you connect my alarm to a monitoring company?', a: 'We don’t sell monitoring. If your system supports a monitoring service you arrange yourself, we can help make sure the equipment is installed and named correctly.' },
      { q: 'Do I need a sensor on every window?', a: 'Not always. Many people start with exterior doors, ground-floor windows that are easy to reach, and a motion sensor. We’ll help you prioritise.' },
    ],
    related: ['security-camera-installation', 'customer-owned-equipment-installation', 'troubleshooting-and-support'],
    priceKeys: ['alarm'],
    illustration: 'alarm',
  },
  'video-doorbell-installation': {
    slug: 'video-doorbell-installation',
    metaTitle: 'Battery Video Doorbell Installation in Toronto & the GTA',
    metaDescription:
      'Battery video doorbell installation: correct height and angle, Wi-Fi check at the door, app setup and a quick lesson on answering visitors from your phone.',
    eyebrow: 'Video doorbells',
    h1: 'Video doorbell installation, done right the first time',
    lead:
      'A doorbell mounted a little too high, too low or at the wrong angle can miss faces and parcels. We install battery video doorbells so they see what matters, stay connected, and are easy for you to use.',
    whoFor: [
      'You want to see and talk to visitors from your phone',
      'You want to know when parcels arrive',
      'You bought a battery doorbell and want it mounted neatly',
    ],
    includes: [
      'Wi-Fi strength test at the door before mounting',
      'Mounting at a sensible height, with a wedge or corner kit if the model provides one',
      'App setup, chime options and notification settings',
      'Motion zones tuned to your step, not the passing traffic',
      'A quick lesson: answering, quick replies, sharing access with family',
    ],
    process: [
      { title: 'Check the door', body: 'We look at the frame, siding or brick and the Wi-Fi signal at the door.' },
      { title: 'Mount and angle', body: 'We mount the doorbell where it captures faces and the doorstep, using an angled mount where needed.' },
      { title: 'Connect and tune', body: 'We pair it with your app, set motion zones and notifications, and connect a chime if your model supports one.' },
      { title: 'Show you how', body: 'We test a ring with you and show you how to answer, review clips and share access.' },
    ],
    goodToKnow: [
      { title: 'Battery doorbells need charging', body: 'How often depends on how busy your door is, your settings and the cold. Some models can also run from existing doorbell wiring — we focus on battery installs.' },
      { title: 'Condos and rentals', body: 'Hallways and exterior doors may be controlled by your condo corporation or landlord. Please get permission before booking.' },
      { title: 'Existing chimes', body: 'Whether your doorbell can ring an existing indoor chime depends on the model. Many offer a plug-in chime instead.' },
    ],
    notIncluded: [
      'The doorbell and accessories',
      'Rewiring or replacing doorbell transformers',
      'Repairs to door frames or siding',
      'Cloud recording subscriptions',
    ],
    faqs: [
      { q: 'Can you install my doorbell on brick?', a: 'Yes. Brick and stone need masonry anchors and a little more time. We’ll confirm the surface in your quote.' },
      { q: 'Is a doorbell cheaper when added to a camera or alarm job?', a: 'Yes. When a battery doorbell is installed on the same visit as cameras or an alarm, it is priced as an add-on rather than a standalone visit.' },
      { q: 'Will my doorbell still record without a subscription?', a: 'Some models offer limited features without a plan; many need a subscription to save video. We’ll explain what your model does before you decide.' },
    ],
    related: ['security-camera-installation', 'customer-owned-equipment-installation', 'troubleshooting-and-support'],
    priceKeys: ['doorbell'],
    illustration: 'doorbell',
  },
  'customer-owned-equipment-installation': {
    slug: 'customer-owned-equipment-installation',
    metaTitle: 'Install Your Own Security Cameras, Alarm or Doorbell',
    metaDescription:
      'Already bought cameras, an alarm kit or a video doorbell? We check compatibility, install it properly and teach you how to use it. Toronto, the GTA and nearby.',
    eyebrow: 'Your own equipment',
    h1: 'You bought it. We’ll install it properly.',
    lead:
      'Plenty of people buy a camera kit, alarm system or video doorbell and then realise installing it is a job in itself. Bring the equipment — we bring the ladder, the tools and the patience.',
    whoFor: [
      'You bought equipment online or in store and it is still in the box',
      'You started installing and got stuck',
      'You received equipment as a gift or moved into a home with devices already there',
    ],
    includes: [
      'A compatibility check before installation (model, app, network)',
      'Mounting and setup as for any other installation',
      'Testing every device we install',
      'A walkthrough tailored to your brand and app',
    ],
    process: [
      { title: 'Tell us what you have', body: 'Share the brand and model names in your estimate request. Photos of the boxes or product pages help.' },
      { title: 'We check compatibility', body: 'We confirm the equipment suits your home, your Wi-Fi and the spots you have in mind — and tell you before the visit if something won’t work.' },
      { title: 'Install and test', body: 'We mount, connect and test, exactly as we would with equipment we recommend.' },
      { title: 'Learn your system', body: 'We show you how your specific app works, so you are not left guessing.' },
    ],
    goodToKnow: [
      { title: 'Your warranty stays with the manufacturer', body: 'Equipment defects are covered by the manufacturer’s warranty, not ours. We’ll help you identify a faulty device if we find one.' },
      { title: 'Used or older equipment', body: 'We can often reuse equipment, but some older devices no longer receive app or security updates. We will tell you if we think something should be replaced.' },
      { title: 'You keep control of accounts', body: 'The app account should be in your name. You sign in yourself; we never need your password.' },
    ],
    notIncluded: [
      'Replacement parts or accessories you don’t have',
      'Repairs to faulty equipment',
      'Wired, PoE or hard-wired systems',
    ],
    faqs: [
      { q: 'Do you charge differently if I supply the equipment?', a: 'No. Our prices are for labour, so they are the same whether you bought the equipment or we help you choose it. Equipment is always separate.' },
      { q: 'What if a device is faulty?', a: 'We’ll tell you what we found and stop work on that device. You can then return or exchange it with the seller or manufacturer.' },
      { q: 'Which brands do you install?', a: 'We work with common consumer battery and wireless camera, doorbell and alarm systems. We aren’t affiliated with any manufacturer. Tell us the brand and model and we’ll confirm before booking.' },
    ],
    related: ['security-camera-installation', 'wireless-alarm-installation', 'video-doorbell-installation'],
    priceKeys: ['cameras', 'doorbell', 'alarm'],
    illustration: 'toolkit',
  },
  'troubleshooting-and-support': {
    slug: 'troubleshooting-and-support',
    metaTitle: 'Security Camera & Alarm Troubleshooting and Setup Help',
    metaDescription:
      'Cameras offline, alerts not arriving, alarm beeping, app confusion? In-home troubleshooting, reconfiguration and patient training for cameras, doorbells and wireless alarms.',
    eyebrow: 'Troubleshooting & support',
    h1: 'When your system isn’t behaving, we’ll sort it out',
    lead:
      'Cameras that keep dropping offline, notifications that stopped, an alarm that chirps at 3 a.m., or simply an app nobody at home understands — we diagnose the problem, fix the setup and explain it in plain language.',
    whoFor: [
      'Devices went offline after a new router or internet provider',
      'Too many alerts — or none at all',
      'A family member needs a patient, unhurried lesson',
    ],
    includes: [
      'Diagnosis of connection, power and configuration issues',
      'Reconnecting devices to a new network',
      'Notification, motion-zone and user-access cleanup',
      'Training for anyone in the household who needs it',
    ],
    process: [
      { title: 'Describe the problem', body: 'Tell us what is happening, the brand and model, and anything that changed recently (new router, new phone, power outage).' },
      { title: 'Diagnose on site', body: 'The visit includes the first hour. Most configuration problems are found and fixed within it.' },
      { title: 'Approve any extra time', body: 'If more time is needed, we tell you why and how long we expect before continuing. Nothing extra happens without your OK.' },
      { title: 'Leave it understood', body: 'We finish by showing you what changed and how to handle it next time.' },
    ],
    goodToKnow: [
      { title: 'Some fixes need the manufacturer', body: 'Account lockouts, subscription billing and warranty replacements go through the manufacturer. We can help you prepare for that call.' },
      { title: 'Codes and passwords stay yours', body: 'We never ask for your alarm code or account password. If a reset is needed, you enter the new credentials yourself.' },
    ],
    notIncluded: ['Replacement equipment or parts', 'Internet service problems that require your provider', 'Electrical repairs'],
    faqs: [
      { q: 'Can you fix equipment you didn’t install?', a: 'Usually, yes. We troubleshoot common consumer cameras, doorbells and wireless alarms regardless of who installed them.' },
      { q: 'What if the problem takes longer than an hour?', a: 'We stop, explain what we’ve found and estimate the extra time. Additional time is only charged once you approve it.' },
      { q: 'Do you offer remote support?', a: 'Not at the moment. Support is provided during a home visit so we can check devices and the network in person.' },
    ],
    related: ['security-camera-installation', 'wireless-alarm-installation', 'customer-owned-equipment-installation'],
    priceKeys: ['troubleshooting'],
    illustration: 'support',
  },
};

/** General FAQs used on the homepage and FAQ page. */
export const generalFaqs: { group: string; items: Faq[] }[] = [
  {
    group: 'Getting started',
    items: [
      { q: 'How do I get a price?', a: 'Send an estimate request with what you need and where you live. We’ll contact you to talk it through and send a written quote. Some jobs need photos or a short site visit before the price is final.' },
      { q: 'Do I have to buy equipment from you?', a: 'No. We install equipment you already own, and our prices cover labour only. If you haven’t bought anything yet, we can explain what to look for.' },
      { q: 'Which areas do you serve?', a: 'Toronto, the GTA municipalities of Peel, York, Durham and Halton, plus nearby communities including Barrie, Innisfil, Bradford West Gwillimbury, Orillia and Hamilton. Appointment availability and any travel charge are confirmed with your quote.' },
      { q: 'Is the estimate request a commitment?', a: 'No. It simply starts the conversation. You decide after you’ve seen the written quote.' },
    ],
  },
  {
    group: 'Cameras, alarms and monitoring',
    items: [
      { q: 'What’s the difference between cameras and an alarm?', a: 'Cameras let you see and record what happens. An intrusion alarm detects doors, windows or movement while it is armed and sounds a siren and alerts you. Many homes use both.' },
      { q: 'Do you provide professional monitoring?', a: 'No. We install self-monitored systems that alert your phone. Professional monitoring is a separate service offered by monitoring companies under their own contracts.' },
      { q: 'Do I need a subscription?', a: 'It depends on the brand. Many cameras and doorbells need a paid plan to save video in the cloud; some record locally. Any subscription is between you and the manufacturer, and we’ll explain your options.' },
      { q: 'Will you ask for my alarm code or passwords?', a: 'Never. You set and enter your own codes and passwords. Our forms will never ask for them, and you should never share them by email.' },
    ],
  },
  {
    group: 'On the day',
    items: [
      { q: 'How long does an installation take?', a: 'It depends on the number of devices, the mounting surfaces and access. We’ll give you a realistic time window with your quote.' },
      { q: 'Do I need to be home?', a: 'Yes — an adult should be present so we can agree final positions, connect to your Wi-Fi with you, and walk you through the system at the end.' },
      { q: 'What should I prepare?', a: 'Your Wi-Fi name and password ready to enter yourself, the manufacturer’s app installed and signed in on your phone, and clear access to doors and mounting spots. See our preparation guide for a checklist.' },
    ],
  },
];
