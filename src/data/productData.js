export const COLOR_VARIANTS = {
  cloud: {
    id: 'cloud',
    name: 'CLOUD WHITE',
    shortName: 'Cloud White',
    swatchHex: '#F5F3ED',
    bodyHex: '#F3F0E8',
    innerTrayHex: '#E5E2D9',
    tipHex: '#EBE8DF',
    contactHex: '#D5D7D4',
    hingeHex: '#C9CBC7',
    accentText: 'Matte cream-white finish · Silver acoustic contacts',
    studioBg: '#E8E8E4',
    badgeClass: 'bg-[#F5F3ED] text-[#171918] border-[#171918]/20',
  },
  mint: {
    id: 'mint',
    name: 'MINT GREEN',
    shortName: 'Mint Green',
    swatchHex: '#B9DCCD',
    bodyHex: '#B5D9C9',
    innerTrayHex: '#9EC5B4',
    tipHex: '#A7CEBD',
    contactHex: '#D5D7D4',
    hingeHex: '#C2C7C4',
    accentText: 'Matte mineral-mint finish · Silver acoustic contacts',
    studioBg: '#DFEAE4',
    badgeClass: 'bg-[#B9DCCD] text-[#171918] border-[#171918]/15',
  },
  midnight: {
    id: 'midnight',
    name: 'MIDNIGHT GRAY',
    shortName: 'Midnight Gray',
    swatchHex: '#252827',
    bodyHex: '#262827',
    innerTrayHex: '#1C1E1D',
    tipHex: '#171918',
    contactHex: '#929692',
    hingeHex: '#6F7370',
    accentText: 'Matte obsidian-gray finish · Brushed dark contacts',
    studioBg: '#202322',
    badgeClass: 'bg-[#262827] text-[#F5F3ED] border-[#F5F3ED]/20',
  },
};

export const PLAYGROUND_BACKGROUNDS = [
  {
    id: 'obsidian',
    name: 'Obsidian Studio',
    bg: '#171918',
    text: '#F5F3ED',
    swatch: '#171918',
    envIntensity: 0.9,
  },
  {
    id: 'pearl',
    name: 'Pearl Daylight',
    bg: '#F5F3ED',
    text: '#171918',
    swatch: '#F5F3ED',
    envIntensity: 1.1,
  },
  {
    id: 'mint-mist',
    name: 'Mint Horizon',
    bg: '#DCE8E2',
    text: '#171918',
    swatch: '#B9DCCD',
    envIntensity: 1.05,
  },
];

export const PRODUCT_PRICING = {
  currency: '₹',
  price: 4999,
  originalPrice: 6999,
  discountLabel: 'Demo Launch Offer',
};

export const EARBUD_CALLOUTS = [
  {
    id: 'tip',
    label: 'Sculpted Silicone Tip',
    sublabel: 'Soft acoustic seal geometry',
    side: 'left',
    anchor: [-0.95, 0.72, 0.34],
  },
  {
    id: 'grille',
    label: 'Fine Speaker Grille',
    sublabel: 'Precision micro-perforated mesh',
    side: 'left',
    anchor: [-0.88, 0.66, 0.2],
  },
  {
    id: 'mic',
    label: 'Dual Beamforming Mic',
    sublabel: 'Recessed acoustic port',
    side: 'right',
    anchor: [0.95, 0.56, 0.16],
  },
  {
    id: 'contacts',
    label: 'Metallic Charging Contacts',
    sublabel: 'Flush stem interface',
    side: 'right',
    anchor: [0.85, 0.14, 0.04],
  },
  {
    id: 'body',
    label: 'Contoured Acoustic Shell',
    sublabel: 'Matte tactile finish',
    side: 'right',
    anchor: [1.02, 0.62, -0.05],
  },
];

export const SOUND_FEATURES = [
  {
    id: 'immersive',
    title: 'Immersive Audio',
    description:
      'Spatial depth and balanced tonal warmth crafted for intimate listening across every genre.',
    tag: '01 / ACOUSTICS',
  },
  {
    id: 'anc',
    title: 'Active Noise Cancellation',
    description:
      'Quiet the surrounding room with adaptive acoustic isolation that preserves natural clarity.',
    tag: '02 / SILENCE',
  },
  {
    id: 'voice',
    title: 'Clear Voice Calls',
    description:
      'Focused voice pickup designed to keep conversations natural even in bustling city air.',
    tag: '03 / CLARITY',
  },
  {
    id: 'comfort',
    title: 'Ergonomic Comfort',
    description:
      'Weight-balanced silhouette and soft silicone geometry shaped for hours of effortless wear.',
    tag: '04 / FIT',
  },
  {
    id: 'wireless',
    title: 'Wireless Connectivity',
    description:
      'Instant pairing the moment the charging case opens, with seamless switching across devices.',
    tag: '05 / SEAMLESS',
  },
  {
    id: 'touch',
    title: 'Touch Controls',
    description:
      'Subtle capacitive stem grooves respond to gentle taps and slides without pressing inward.',
    tag: '06 / GESTURE',
  },
];

export const LIFESTYLE_SCENES = [
  {
    id: 'commute',
    chapter: '01 / MORNING COMMUTE',
    title: 'Motion turns serene.',
    subtitle: 'Step onto the platform and let the city soften into pure rhythm.',
    image: '/images/lifestyle-commute.jpg',
    align: 'left',
  },
  {
    id: 'desk',
    chapter: '02 / WORKING AT A DESK',
    title: 'Focus without friction.',
    subtitle: 'A quiet studio wherever you open your notebook.',
    image: '/images/lifestyle-desk.jpg',
    align: 'right',
  },
  {
    id: 'travel',
    chapter: '03 / TRAVELLING',
    title: 'Above the cabin hum.',
    subtitle: 'Long-haul calm wrapped in soft tactile weightlessness.',
    image: '/images/lifestyle-travel.jpg',
    align: 'left',
  },
  {
    id: 'fitness',
    chapter: '04 / FITNESS & WORKOUTS',
    title: 'Locked to your pace.',
    subtitle: 'Balanced ergonomics that stay effortless through every stride.',
    image: '/images/lifestyle-fitness.jpg',
    align: 'right',
  },
  {
    id: 'relax',
    chapter: '05 / RELAXING WITH MUSIC',
    title: 'Evening, unplugged.',
    subtitle: 'Warm detail and intimate staging when the lights dim low.',
    image: '/images/lifestyle-relax.jpg',
    align: 'left',
  },
];

export const SAMPLE_SPECIFICATIONS = [
  {
    label: 'Product Type',
    value: 'True Wireless In-Ear Audio System',
    note: 'Sample configuration',
  },
  {
    label: 'Connectivity',
    value: 'Wireless Bluetooth® Low-Energy Audio (Sample)',
    note: 'Multi-device pairing ready',
  },
  {
    label: 'Driver Size',
    value: '11 mm Custom Dynamic Acoustic Driver (Sample)',
    note: 'Balanced diaphragm architecture',
  },
  {
    label: 'Battery Life',
    value: 'Up to 6 hrs earbuds / 28 hrs with case (Sample)',
    note: 'Usage-dependent illustrative estimate',
  },
  {
    label: 'Charging Port',
    value: 'USB-C Recessed Bottom Port',
    note: 'Universal cable interface',
  },
  {
    label: 'Water Resistance',
    value: 'Splash & Sweat Resistant Enclosure (Sample)',
    note: 'Designed for everyday movement',
  },
  {
    label: 'Microphone',
    value: 'Dual Beamforming Acoustic Array (Sample)',
    note: 'Integrated stem mesh vents',
  },
  {
    label: 'Charging Case Details',
    value: 'Pebble Soft-Touch Shell · Precision Metal Hinge · Front LED',
    note: 'Magnetic earbud cradle',
  },
];
