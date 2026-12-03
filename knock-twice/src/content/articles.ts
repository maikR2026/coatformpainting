import type { ServiceSlug } from '@/config/services';

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'note'; text: string }
  | { type: 'compare'; headers: [string, string, string]; rows: [string, string, string][] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  published: string; // ISO date
  updated?: string;
  readingMinutes: number;
  topic: string;
  body: ArticleBlock[];
  related: ServiceSlug[];
};

export const articles: Article[] = [
  {
    slug: 'battery-vs-wired-security-cameras',
    title: 'Battery cameras vs. wired cameras: which suits your home?',
    description:
      'A plain-language comparison of battery-powered and wired security cameras: installation, reliability, recording, maintenance and cost considerations for homeowners.',
    summary: 'How the two types differ in installation, recording, upkeep and reliability — and how to decide.',
    published: '2026-12-03',
    readingMinutes: 6,
    topic: 'Cameras',
    related: ['security-camera-installation', 'customer-owned-equipment-installation'],
    body: [
      { type: 'p', text: 'If you are shopping for home cameras, the first fork in the road is power: does the camera run on a rechargeable battery, or is it connected to a cable? Both can work well. The right choice depends on your home, how much you want to record and how much upkeep you are willing to do.' },
      { type: 'note', text: 'Every model is different. Battery life, recording features and weather ratings vary widely, so always check the manufacturer’s specifications for the exact camera you are considering.' },
      { type: 'h2', text: 'The short version' },
      {
        type: 'compare',
        headers: ['', 'Battery / wireless', 'Wired (incl. PoE)'],
        rows: [
          ['Installation', 'Usually no cables through walls; mounts almost anywhere with Wi-Fi', 'Cables must be run to each camera; more planning and labour'],
          ['Power', 'Rechargeable battery, sometimes with an optional solar panel', 'Constant power from a cable or adapter'],
          ['Recording style', 'Typically records short clips when motion is detected', 'Often capable of continuous (24/7) recording'],
          ['Connection', 'Wi-Fi — signal strength at the mounting spot matters', 'Network cable (PoE) or Wi-Fi with a power cable'],
          ['Upkeep', 'Periodic recharging, more often in cold weather', 'Little routine upkeep once installed'],
          ['Flexibility', 'Easy to move or add later', 'Harder to move once cables are in place'],
        ],
      },
      { type: 'h2', text: 'When battery cameras make sense' },
      { type: 'list', items: ['You want cameras up without opening walls or running cables outside', 'You rent, or may move, and want equipment you can take with you', 'You mainly want alerts and clips when something happens, not 24/7 footage', 'Your Wi-Fi is strong at the places you want cameras'] },
      { type: 'p', text: 'The trade-off is maintenance. You will need to recharge or swap batteries, and how often depends on the model, how busy the area is, your motion settings and the temperature. In an Ontario winter, expect batteries to drain faster than in summer. Some cameras accept a small solar panel, which can help in sunny spots.' },
      { type: 'h2', text: 'When wired cameras make sense' },
      { type: 'list', items: ['You want continuous recording, not just motion clips', 'You want to avoid recharging altogether', 'You are renovating anyway, so walls and soffits are open', 'You want many cameras recording to one local recorder (NVR)'] },
      { type: 'p', text: 'Wired systems take more work to install, because cable has to reach every camera — through attics, basements or exterior walls. That is skilled work, and in some cases it overlaps with electrical work, which in Ontario must be done by appropriately licensed people. Knock Twice currently installs battery and wireless cameras only.' },
      { type: 'h2', text: 'Questions to ask yourself' },
      { type: 'list', items: ['What do I actually want to see — faces at the door, cars in the driveway, the back gate?', 'Do I want to review every minute of the day, or just what happened when motion was detected?', 'Is my Wi-Fi strong at the door and the driveway? (Test it with your phone standing where the camera would go.)', 'Am I happy to recharge batteries a few times a year — or more?', 'Will I need a subscription to save video? What does it cost per year?'] },
      { type: 'h2', text: 'A practical approach' },
      { type: 'p', text: 'Many homeowners start with a battery doorbell and one or two battery cameras covering the driveway and back door. If you later find you want 24/7 recording of a particular spot, that is the place to consider a wired camera. Starting small means you learn what you actually use before investing more.' },
    ],
  },
  {
    slug: 'motion-vs-continuous-recording',
    title: 'Motion recording vs. continuous recording, explained',
    description:
      'What motion-triggered and continuous (24/7) recording really mean for home security cameras, including storage, missed moments, alerts and subscriptions.',
    summary: 'What each recording mode captures, what it can miss, and how storage and subscriptions fit in.',
    published: '2026-12-03',
    readingMinutes: 5,
    topic: 'Cameras',
    related: ['security-camera-installation', 'troubleshooting-and-support'],
    body: [
      { type: 'p', text: 'Camera boxes and apps use the words “recording”, “events”, “clips” and “history” in slightly different ways. Understanding the two basic modes will help you choose equipment and set it up so you get the footage you expect.' },
      { type: 'h2', text: 'Motion (event) recording' },
      { type: 'p', text: 'The camera stays in a low-power state and starts recording when it detects motion or a person, saving a short clip. This is how most battery cameras work, because recording all day would drain the battery quickly.' },
      { type: 'list', items: ['Saves storage and battery', 'Makes footage easy to review — you see only what happened', 'Can miss the first second or two while the camera wakes up (varies by model)', 'May miss slow or distant movement, depending on sensitivity and detection type'] },
      { type: 'h2', text: 'Continuous (24/7) recording' },
      { type: 'p', text: 'The camera records all the time, usually to a local recorder, a memory card or a cloud plan that supports it. This normally requires constant power, so it is mostly found on wired or plugged-in cameras.' },
      { type: 'list', items: ['Nothing is missed while the camera is working', 'Needs much more storage', 'Reviewing footage takes longer, although many apps mark motion events on the timeline', 'Usually needs a constant power supply'] },
      { type: 'h2', text: 'Where does the footage go?' },
      { type: 'p', text: 'Clips are stored either locally (a memory card, a hub, or a recorder in your home) or in the manufacturer’s cloud. Cloud storage is often a paid subscription, and features like saving clips, longer history or person detection may depend on that plan. Local storage avoids monthly fees but can be lost if the device is stolen or damaged.' },
      { type: 'note', text: 'Check what your camera does without a subscription before you buy. Some models offer live view only; others store clips locally for free.' },
      { type: 'h2', text: 'Getting motion recording right' },
      { type: 'list', items: ['Aim cameras so people walk across or toward them at a reasonable distance', 'Use activity zones to ignore the street, trees and neighbours’ property', 'Adjust sensitivity gradually — too high means constant alerts; too low means missed events', 'Test by walking the path a visitor would take and checking the clip'] },
      { type: 'p', text: 'During installation we tune zones and sensitivity with you, then show you how to adjust them later. Most frustration with cameras comes from settings, not hardware.' },
    ],
  },
  {
    slug: 'internet-and-power-outages',
    title: 'What happens to cameras and alarms during internet or power outages?',
    description:
      'How home security cameras, video doorbells and wireless alarms typically behave when the internet or power goes out, and how to plan for it. Model-dependent guidance.',
    summary: 'A realistic look at what keeps working, what stops, and the backup options to ask about.',
    published: '2026-12-03',
    readingMinutes: 6,
    topic: 'Planning',
    related: ['wireless-alarm-installation', 'security-camera-installation', 'troubleshooting-and-support'],
    body: [
      { type: 'p', text: 'Most consumer security devices rely on two things: power and an internet connection. When one of them goes down, some features stop. Knowing what to expect — for your specific equipment — avoids unpleasant surprises.' },
      { type: 'note', text: 'Behaviour differs by brand and model. Treat this article as a guide to the questions to ask, then check your manufacturer’s documentation.' },
      { type: 'h2', text: 'If the internet goes down' },
      { type: 'list', items: ['Cloud-connected cameras and doorbells usually can’t send alerts or upload clips', 'Some cameras keep recording to a memory card or local hub and upload later; others don’t record at all', 'You typically can’t view cameras remotely until the connection returns', 'Many wireless alarm systems still detect and sound the siren locally, because sensors talk directly to the panel — but phone alerts may stop', 'Some alarm systems offer a cellular backup connection, often as a paid option'] },
      { type: 'h2', text: 'If the power goes out' },
      { type: 'list', items: ['Battery cameras and doorbells keep running on their own batteries — but your router and modem usually don’t, so they may lose their connection', 'Alarm panels often include a backup battery; how long it lasts varies', 'Plug-in and wired cameras stop unless they are on a backup power supply'] },
      { type: 'p', text: 'A small uninterruptible power supply (UPS) for your modem and router can keep the internet up for a while during short outages, if your internet service itself stays up. Size and runtime depend on your equipment; this is something to discuss with an electronics retailer.' },
      { type: 'h2', text: 'Questions to ask before you buy' },
      { type: 'list', items: ['Does the camera record locally when the internet is down?', 'Does the alarm panel have a backup battery, and how long is it rated for?', 'Does the alarm system offer cellular backup? Is there a fee?', 'Will the siren sound without internet?', 'What happens to automations and schedules during an outage?'] },
      { type: 'h2', text: 'After an outage' },
      { type: 'p', text: 'Most devices reconnect on their own. If some don’t — especially after a router replacement or a change of internet provider — they may need to be reconnected to the network. That is one of the most common troubleshooting calls we get.' },
    ],
  },
  {
    slug: 'preparing-for-installation',
    title: 'How to prepare for a security installation',
    description:
      'A simple checklist to prepare for a home camera, doorbell or wireless alarm installation: accounts, Wi-Fi, access, equipment and decisions to make beforehand.',
    summary: 'A short checklist so your installation is smooth, quick and done the way you want.',
    published: '2026-12-03',
    readingMinutes: 4,
    topic: 'Planning',
    related: ['customer-owned-equipment-installation', 'security-camera-installation', 'wireless-alarm-installation'],
    body: [
      { type: 'p', text: 'A little preparation makes installation day faster and means you end up with a system set up the way you want. None of this is complicated — and if you’re unsure about anything, we’ll help on the day.' },
      { type: 'h2', text: 'A week or so before' },
      { type: 'list', items: ['If you are supplying equipment, check that everything has arrived and the boxes are complete', 'Charge battery cameras and doorbells fully if the manual recommends it', 'Note the brand and model numbers — we may ask to confirm compatibility', 'If you live in a condo, townhouse complex or rental, get written permission for anything mounted outside your unit'] },
      { type: 'h2', text: 'Accounts and Wi-Fi' },
      { type: 'list', items: ['Install the manufacturer’s app on your phone and create your account in your own name', 'Have your Wi-Fi network name and password ready — you will enter it yourself', 'Make sure your phone is updated and you can receive the app’s verification codes', 'Decide who else in the household should have access'] },
      { type: 'note', text: 'Never email or text anyone your alarm codes or account passwords — including us. We will never ask for them.' },
      { type: 'h2', text: 'Decisions to think about' },
      { type: 'list', items: ['What do you most want to see or be alerted to?', 'Which doors does your household actually use day to day? (Keypad placement.)', 'Do you have pets that roam while the alarm is armed?', 'Are there neighbours’ windows or yards you want to keep out of view?'] },
      { type: 'h2', text: 'On the day' },
      { type: 'list', items: ['Clear access to doors, windows and mounting spots', 'Move vehicles if we need to reach the driveway or garage', 'Secure pets', 'Set aside time at the end for the walkthrough — it is the most valuable part'] },
    ],
  },
  {
    slug: 'comparing-security-installation-quotes',
    title: 'How to compare security installation quotes',
    description:
      'What to look for when comparing home security installation quotes: scope, equipment, labour, subscriptions, contracts, exclusions and the questions to ask every installer.',
    summary: 'The questions that make quotes comparable — and the details that hide in the fine print.',
    published: '2026-12-03',
    readingMinutes: 6,
    topic: 'Buying advice',
    related: ['security-camera-installation', 'wireless-alarm-installation', 'customer-owned-equipment-installation'],
    body: [
      { type: 'p', text: 'Security quotes can be hard to compare. One installer bundles equipment, another quotes labour only, a third offers “free” installation tied to a long monitoring contract. Here is how to line them up fairly.' },
      { type: 'h2', text: 'Separate the four costs' },
      { type: 'list', items: ['Equipment — what devices, which models, and who owns them', 'Installation labour — what is included, and what would cost extra', 'Subscriptions — cloud recording or app plans, paid to the manufacturer', 'Monitoring — a separate monthly service, if you want one, usually with its own contract'] },
      { type: 'p', text: 'A low monthly price can hide a long contract; a low installation price can exclude things you assumed were included. Ask for each part in writing.' },
      { type: 'h2', text: 'Questions to ask every installer' },
      { type: 'list', items: ['Exactly which devices are included, by model?', 'Do I own the equipment outright, or is it tied to a contract?', 'Is there a contract term or cancellation fee?', 'What does the price exclude — brick, high mounting, travel, extra sensors?', 'Will the system work without a subscription? What features would I lose?', 'Who do I contact if something stops working, and what does that cost?', 'Is there any written warranty on workmanship? What does it cover?', 'Do you carry liability insurance? (Ask to see the certificate.)'] },
      { type: 'h2', text: 'Watch for' },
      { type: 'list', items: ['Pressure to sign the same day', 'Scare tactics or crime statistics with no source', 'Quotes that don’t name equipment models', 'Monitoring bundled in when you only asked for cameras', 'Requests for your alarm codes or account passwords — a reputable installer never needs them'] },
      { type: 'note', text: 'In Ontario, consumer protection rules can apply to some home service contracts, especially those signed at your door. If you are signing a contract, read it carefully and consult the Ontario government’s consumer protection resources if you have questions.' },
      { type: 'h2', text: 'How we quote' },
      { type: 'p', text: 'Our quotes list labour separately from equipment, state assumptions and exclusions, and include any travel charge before you agree to anything. We don’t sell monitoring contracts and don’t require subscriptions.' },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
