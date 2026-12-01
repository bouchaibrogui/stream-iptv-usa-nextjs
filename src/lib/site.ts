export const SITE_URL = 'https://stream-iptv-usa.com';
export const WHATSAPP_NUMBER = '212604034330';
export const WHATSAPP_DISPLAY = '+212 604 034 330';
export const EMAIL = 'info@stream-iptv-usa.com';

const SITE_DOMAIN = SITE_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '');

export const TRIAL_MESSAGE =
  'hello stream-iptv-usa.com, I want to start my 24-hour free trial.';

export const BUY_MESSAGE =
  'hello stream-iptv-usa.com, I want to buy a subscription.';

export function waLink(message: string = TRIAL_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const TRIAL_LINK = waLink(TRIAL_MESSAGE);
export const BUY_LINK = waLink(BUY_MESSAGE);

export function buyPlanLink(tier: string, name: string, price: number): string {
  return waLink(
    `hello stream-iptv-usa.com, I want to buy the ${tier} ${name} plan ($${price.toFixed(2)}).`,
  );
}

export type Plan = {
  name: string;
  months: string;
  price: number;
  perMonth?: string;
  devices: number;
};

export const PREMIUM_PLANS: Plan[] = [
  { name: '1 month', months: '1 mo', price: 19.99, devices: 1 },
  { name: '3 months', months: '3 mo', price: 49.99, perMonth: '$16.66/mo', devices: 1 },
  { name: '6 months', months: '6 mo', price: 79.99, perMonth: '$13.33/mo', devices: 1 },
  { name: '12 months', months: '12 mo', price: 99.99, perMonth: '$8.33/mo', devices: 1 },
  { name: '12 months — 2 devices', months: '12 mo', price: 159.99, devices: 2 },
  { name: '12 months — 3 devices', months: '12 mo', price: 224.99, devices: 3 },
  { name: '12 months — 4 devices', months: '12 mo', price: 269.99, devices: 4 },
];

export const BASIC_PLANS: Plan[] = [
  { name: '1 month', months: '1 mo', price: 14.99, devices: 1 },
  { name: '3 months', months: '3 mo', price: 24.99, perMonth: '$8.33/mo', devices: 1 },
  { name: '6 months', months: '6 mo', price: 39.99, perMonth: '$6.66/mo', devices: 1 },
  { name: '12 months', months: '12 mo', price: 59.99, perMonth: '$4.99/mo', devices: 1 },
  { name: '12 months — 2 devices', months: '12 mo', price: 109.99, devices: 2 },
  { name: '12 months — 3 devices', months: '12 mo', price: 159.99, devices: 3 },
  { name: '12 months — 4 devices', months: '12 mo', price: 199.99, devices: 4 },
];

export const PREMIUM_FEATURES = [
  '57,000+ live channels',
  '185,000+ movies',
  '49,000+ series',
  'NFL, NBA, UFC, boxing PPV & Champions League',
  'All sports & PPV included',
  'HBO, Showtime, Starz & premium channels',
  'TV guide (EPG)',
  'HD / FHD / 4K / 8K quality',
  'Fast, stable streaming',
  'Support on WhatsApp',
];

export const BASIC_FEATURES = [
  '10,000+ channels',
  '80,000 VOD (movies & series)',
  'NFL, NBA & Champions League',
  'EPG TV guide',
  'Free updates',
  'Support on WhatsApp',
  'HD / FHD',
  'All devices',
];

export const CHANNELS = [
  'ABC', 'NBC', 'CBS', 'FOX', 'ESPN', 'ESPN2', 'NFL Network', 'NBA TV',
  'HBO', 'Showtime', 'Starz', 'Cinemax', 'TNT', 'TBS', 'AMC', 'FX',
  'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN', 'Paramount+',
];

export type DeviceGuide = {
  id: string;
  name: string;
  note: string;
  app: string;
  steps: string[];
};

export const DEVICES: DeviceGuide[] = [
  {
    id: 'firestick', name: 'Amazon Firestick / Fire TV', note: 'Fire TV Stick, Stick 4K, Stick 4K Max and Fire TV Cube.',
    app: 'IBO Pro Player via Downloader (ask on WhatsApp for the current code)',
    steps: [
      "Settings → My Fire TV → Developer Options → turn on 'Apps from Unknown Sources'.",
      'Install the Downloader app from the Amazon Appstore and open it.',
      'Download IBO Pro Player via Downloader (ask on WhatsApp for the current code) and press Go to start the download.',
      'Install IBO Pro Player, open the app and copy the MAC address + key shown on screen.',
      'Send the MAC + key to us on WhatsApp — we activate your playlist, then restart the app.',
    ],
  },
  {
    id: 'smart-tv', name: 'Smart TV', note: 'Samsung (Tizen) and LG (webOS) Smart TVs.',
    app: 'IBO Player / Smart IPTV from your TV app store',
    steps: [
      'Open the app store on your Samsung or LG TV and install IBO Player.',
      'Open IBO Player and note the MAC address + key shown on screen.',
      'Send the MAC + key to us on WhatsApp and we activate your playlist.',
      'Restart IBO Player — your channels and VOD load automatically.',
      'Use the TV remote to browse live TV, movies and series.',
    ],
  },
  {
    id: 'android', name: 'Android phone / tablet', note: 'All Android phones and tablets.',
    app: 'IPTV Smarters Pro / TiviMate',
    steps: [
      'Install IPTV Smarters Pro from Google Play.',
      'Choose "Login with Xtream Codes API".',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Tap Add User and wait for the channels and EPG to load.',
      'Start watching — favorites and catch-up are built in.',
    ],
  },
  {
    id: 'android-tv', name: 'Android TV / Google TV', note: 'Android TV boxes, Google TV Streamer, Chromecast with Google TV.',
    app: 'TiviMate',
    steps: [
      'Install TiviMate from Google Play on your Android TV.',
      'Open TiviMate and choose Add Playlist, then Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Let the playlist and EPG update, then browse the TV guide.',
      'Add favorites so your top channels are one click away.',
    ],
  },
  {
    id: 'iphone', name: 'iPhone / iPad', note: 'iOS and iPadOS devices.',
    app: 'IPTV Smarters Pro / GSE Smart IPTV',
    steps: [
      'Install IPTV Smarters Pro from the App Store.',
      'Choose "Login with Xtream Codes API".',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Tap Add User and let the guide load.',
      'Watch live TV anywhere — over Wi-Fi or mobile data.',
    ],
  },
  {
    id: 'apple-tv', name: 'Apple TV', note: 'Apple TV 4K and Apple TV HD.',
    app: 'IPTV Smarters Pro / iPlayTV',
    steps: [
      'Install your IPTV player from the App Store on Apple TV.',
      'Open the app and choose Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Wait for the playlist and EPG to load.',
      'Browse the guide with the Siri Remote.',
    ],
  },
  {
    id: 'mac', name: 'Mac', note: 'macOS computers and laptops.',
    app: 'IPTV Smarters Pro / VLC',
    steps: [
      'Install IPTV Smarters Pro for Mac or open VLC.',
      'Log in with the Xtream Codes details we send you on WhatsApp.',
      'Let the channel list and EPG load.',
      'Use full screen for the big-picture experience.',
      'Message us on WhatsApp if a channel needs updating.',
    ],
  },
  {
    id: 'windows', name: 'Windows', note: 'Windows 10 and 11 computers and laptops.',
    app: 'IPTV Smarters Pro / VLC / MyIPTV Player',
    steps: [
      'Install IPTV Smarters Pro for Windows.',
      'Log in with the Xtream Codes details we send you on WhatsApp.',
      'Let the playlist and EPG load.',
      'Pin the app to the taskbar for one-click TV.',
      'For 4K, use a wired (Ethernet) connection where possible.',
    ],
  },
  {
    id: 'mag', name: 'MAG box', note: 'MAG 524, MAG 540 and other MAG boxes.',
    app: 'Built-in portal (Stalker)',
    steps: [
      'Go to Settings → System Settings → Servers → Portals.',
      'Enter the portal URL we send you on WhatsApp.',
      'Restart the box and let the portal load.',
      'Your channels load in the built-in interface.',
      'If the portal does not load, send your MAC address to us on WhatsApp.',
    ],
  },
  {
    id: 'enigma2', name: 'Enigma2', note: 'Enigma2 satellite receivers.',
    app: 'Xtream Codes / M3U bouquet',
    steps: [
      'Send your device details to us on WhatsApp and we get your line ready.',
      'We send the playlist / bouquet file to your receiver.',
      'Upload the bouquet to your Enigma2 box and restart it.',
      'The channels show in your bouquet list.',
      'Message us on WhatsApp if a bouquet needs updating.',
    ],
  },
  {
    id: 'formuler', name: 'Formuler', note: 'Formuler Z11 Pro Max and other Formuler boxes.',
    app: 'MYTVOnline',
    steps: [
      'Open MYTVOnline on your Formuler box.',
      'Choose Add Portal and enter the portal details we send you on WhatsApp.',
      'Connect and let the playlist load.',
      'Browse live TV, VOD and EPG in MYTVOnline.',
      'Use the remote to set up favorites and recordings.',
    ],
  },
  {
    id: 'nvidia', name: 'Nvidia Shield', note: 'Nvidia Shield TV and Shield TV Pro.',
    app: 'TiviMate',
    steps: [
      'Install TiviMate from Google Play on your Shield.',
      'Open TiviMate and add a playlist with Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Let the EPG update and enjoy 4K streaming.',
      'The Shield handles 4K and upscaling better than any other box.',
    ],
  },
  {
    id: 'roku', name: 'Roku', note: 'Roku sticks and Roku TVs.',
    app: 'Screen mirroring / casting',
    steps: [
      'Roku does not run IPTV player apps directly — use screen mirroring instead.',
      'Install IPTV Smarters Pro on your phone or tablet.',
      'Log in with the details we send you on WhatsApp.',
      'Cast or mirror your phone screen to your Roku.',
      'For the best experience, use a Firestick or Android TV box on the same TV.',
    ],
  },
];

export const HOME_FAQ = [
  { q: 'What is Stream IPTV USA?', a: 'Stream IPTV USA is a guide and subscription site for watching IPTV on every device in the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K, working on Firestick, Smart TV, Android, iOS, Windows, Mac and more — with ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime and Starz.' },
  { q: 'How does the free 24-hour trial work?', a: 'Message us on WhatsApp and we activate a free 24-hour trial — no card details needed. Test every channel, every sport and every movie in the evening before you pay anything.' },
  { q: 'What is the difference between Basic and Premium?', a: 'Basic gives you 10,000+ channels and 80,000 VOD in HD/FHD from $14.99/month. Premium gives you 57,000+ channels, 185,000 VOD, 4K/8K, all sports and PPV, plus HBO, Showtime and Starz from $19.99/month.' },
  { q: 'Which devices are supported?', a: 'Firestick, Fire TV, Samsung and LG Smart TVs, Android TV, Android and iOS phones and tablets, Apple TV, Windows, Mac, MAG, Enigma2, Formuler, Nvidia Shield and Roku (via mirroring).' },
  { q: 'How do I pay, and what is the refund policy?', a: 'Pay by card or with the methods we confirm on WhatsApp. If the service does not work and our support team cannot fix it, you can request a refund — see the Refund Policy page for the full terms.' },
  { q: 'Can I watch on more than one device?', a: 'Yes. Premium annual plans cover 2, 3 or 4 devices at the same time — $159.99, $224.99 and $269.99 per year.' },
  { q: 'Is the 24-hour free trial really free?', a: 'Yes. The trial gives you full Premium access for 24 hours — every channel, every movie, every game — and we never ask for card details. Message us on WhatsApp, we activate it, and you test everything on your own TV.' },
  { q: 'What happens after the 24-hour trial ends?', a: 'Nothing is charged and nothing renews on its own. The trial simply stops. If you liked it, pick a plan on the plans page — Basic from $14.99 a month or Premium from $19.99 a month — and message us on WhatsApp to activate it. If not, you walk away and pay nothing.' },
  { q: 'Is Stream IPTV USA a scam?', a: 'That is a fair question, and it is exactly why the trial exists. You do not pay anything first: you test the real service free for 24 hours, with no card details, and you see the channels and the quality on your own TV before you decide. If it does not work for you, you walk away and pay nothing. Prices are listed clearly on the plans page, support answers on WhatsApp, and refunds follow the refund policy. We are an independent guide site, not affiliated with any provider brand — see the disclaimer page.' },
  { q: 'How do I activate the free trial?', a: 'Tap any free-trial button on this site. It opens WhatsApp with a prefilled message — just send it. Tell us your device (Firestick, Smart TV, phone, or anything else) and we send your login details and help you install, free.' },
];

export { SITE_DOMAIN };
