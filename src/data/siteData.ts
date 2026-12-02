import type { ServiceKind } from '../utils/estimateCalculator';

export const BUSINESS_INFO = {
  name: "Greg's Custom Tree Services",
  shortName: "Greg's Custom Tree",
  category: 'Tree Service',
  phoneDisplay: '940-730-3338',
  phoneFormatted: '(940) 730-3338',
  phoneDigits: '9407303338',
  telHref: 'tel:9407303338',
  addressLine: '1014 Landon Ln',
  cityStateZip: 'Wichita Falls, TX 76306',
  fullAddress: '1014 Landon Ln, Wichita Falls, TX 76306',
  googleMapsUrl: 'https://maps.app.goo.gl/cyzTyzaa34LJJYES9',
  rating: '5.0',
  reviewCount: 16,
  hoursPrimary: 'Mon–Sat: 7:00 AM – 7:00 PM',
  hoursEmergency: '24/7 Emergency Storm Response',
  serviceAreas: [
    'Wichita Falls',
    'Country Club',
    'Faith Village',
    'Sunnyside Heights',
    'Sheppard AFB Area',
    'Burkburnett',
    'Iowa Park',
    'Lakeside City',
    'Holliday',
  ],
} as const;

export const SITE_IMAGES = {
  hero: {
    src: './images/hero.jpg',
    alt: 'Tree care climber in safety helmet and harness working along an elevated limb',
  },
  service1: {
    src: './images/service-1.jpg',
    alt: 'Arborist in high-visibility vest, helmet, and climbing spurs cutting a trunk section with a chainsaw',
    imgClassName: 'object-[82%_25%]',
  },
  service2: {
    src: './images/service-2.jpg',
    alt: 'Climber suspended on safety ropes inside a dense tree canopy pruning upper branches',
  },
  service3: {
    src: './images/service-3.jpg',
    alt: 'Commercial stump grinder clearing a tree stump and surface roots in a residential lawn',
  },
  service4: {
    src: './images/service-4.jpg',
    alt: 'Crew worker in safety vest feeding storm-downed tree branches into a wood chipper',
  },
} as const;

export interface ServiceDetail {
  id: ServiceKind;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  image: { src: string; alt: string; imgClassName?: string };
}

export const SERVICES_CATALOG: ServiceDetail[] = [
  {
    id: 'tree-removal',
    index: '01',
    title: 'Tree Removal & Hazardous Takedowns',
    subtitle: 'Controlled sectional rigging over roofs, fences, and tight driveways',
    summary:
      'Dead, storm-split, or leaning trees near structures require calm, piece-by-piece rigging rather than guesswork. We dismantle hazardous oaks, hackberries, and cottonwoods safely and haul every branch away.',
    deliverables: [
      'Sectional roping and controlled lowering away from roofs and sheds',
      'Full trunk bucking, brush chipping, and yard raking',
      'Optional same-visit stump grinding and surface root clearance',
    ],
    idealFor: 'Dead trunks, root-heaving near slabs, and trees encroaching on power drops',
    image: SITE_IMAGES.service1,
  },
  {
    id: 'crown-pruning',
    index: '02',
    title: 'Precision Pruning & Canopy Thinning',
    subtitle: 'Healthier wind flow for mature Wichita Falls pecans and live oaks',
    summary:
      'North Texas straight-line winds punish top-heavy, unthinned canopies. Selective crown thinning, deadwood removal, and roof-line clearance reduce wind sail while keeping natural tree structure intact.',
    deliverables: [
      'Deadwood and crossing-limb removal without ugly lion-tailing',
      'Minimum 8–10 ft clearance off roofs, gutters, and chimneys',
      'Proper wound sealing practices during Texas oak wilt windows',
    ],
    idealFor: 'Overgrown shade canopies, low street/driveway limbs, and pecan nut production',
    image: SITE_IMAGES.service2,
  },
  {
    id: 'stump-grinding',
    index: '03',
    title: 'Stump Grinding & Surface Root Removal',
    subtitle: 'Reclaim lawn space and stop mower damage or termite attraction',
    summary:
      'Old stumps invite pests, sprout unwanted suckers, and ruin curb appeal. Our commercial stump grinder chips stumps 6 to 10 inches below soil grade and clears exposed surface roots so you can re-sod or landscape.',
    deliverables: [
      'Deep below-grade grinding (6–10 inches) ready for topsoil and seed',
      'Backyard gate-friendly equipment access with lawn turf protection',
      'Mulch pile leveling or complete woodchip haul-off upon request',
    ],
    idealFor: 'Old yard stumps, driveway/sidewalk root bumps, and pre-fence installation',
    image: SITE_IMAGES.service3,
  },
  {
    id: 'storm-cleanup',
    index: '04',
    title: '24/7 Emergency Storm Cleanup',
    subtitle: 'Fast response when Texoma high winds, ice, or lightning strike',
    summary:
      'When severe storms drop heavy limbs across driveways, garages, or roofs, call 940-730-3338 directly. We prioritize emergency access clearing, weight relief cuts, and complete debris haul-away.',
    deliverables: [
      'Immediate driveway and roof hazard clearing cuts',
      'Broken hanger limb removal before secondary wind gusts hit',
      'Itemized scope documentation ready for homeowner insurance claims',
    ],
    idealFor: 'Split trunks, downed limbs blocking vehicles, and roof-resting branches',
    image: SITE_IMAGES.service4,
  },
  {
    id: 'lot-clearing',
    index: '05',
    title: 'Lot Clearing & Mesquite / Brush Removal',
    subtitle: 'Clean perimeter clearing for builds, fences, and acreage',
    summary:
      'Overgrown cedar, mesquite, and volunteer hackberry thickets crowd fence lines and stall construction. We selectively clear invasive brush while preserving healthy mature shade trees you want to keep.',
    deliverables: [
      'Selective clearing preserving designated heritage oaks and pecans',
      'Fence-line and alley brush back-cutting to property pins',
      'Chipped mulch dispersal or complete debris haul-off',
    ],
    idealFor: 'New home pads, shop/barn sites, and neglected backyard perimeters',
    image: {
      src: './images/work-8.jpg',
      alt: 'Stump grinder and ground-clearing equipment working along a residential lawn',
    },
  },
];

export type ProjectCategory = 'all' | 'tree-removal' | 'crown-pruning' | 'storm-cleanup' | 'stump-grinding';

export interface LocalProject {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  title: string;
  neighborhood: string;
  species: string;
  scopeMetric: string;
  summary: string;
  highlights: string[];
  image: { src: string; alt: string };
}

export const LOCAL_PROJECTS: LocalProject[] = [
  {
    id: 'country-club-oak',
    category: 'crown-pruning',
    categoryLabel: 'Trimming & Care',
    title: 'Dual Live Oak Crown Thinning & Roof Clearance',
    neighborhood: 'Country Club · Wichita Falls',
    species: 'Texas Live Oak',
    scopeMetric: '2 Mature Trees · 10 ft Roof Clearance',
    summary:
      'Lifted low-hanging canopy branches over a two-story brick roof and driveway while opening interior wind channels ahead of spring storm season.',
    highlights: ['Zero lawn turf ruts', 'Deadwood completely cleared', 'Brush chipped same afternoon'],
    image: {
      src: './images/work-1.jpg',
      alt: 'Mature Texas live oak tree with a wide, balanced shade canopy over green lawn',
    },
  },
  {
    id: 'sunnyside-takedown',
    category: 'tree-removal',
    categoryLabel: 'Tree Removal',
    title: 'Tight-Lot Hazardous Hackberry Sectional Removal',
    neighborhood: 'Sunnyside Heights · Wichita Falls',
    species: 'Sugar Hackberry (52 ft)',
    scopeMetric: 'Zero Fence Impact · 1 Day Completion',
    summary:
      'Dismantled a hollow, storm-compromised hackberry leaning 4 feet from a detached workshop and overhead service line using controlled rigging blocks.',
    highlights: ['Sectional lowering over garage', 'Trunk bucked for firewood', 'Full rake & blow cleanup'],
    image: {
      src: './images/work-2.jpg',
      alt: 'Climber on rigging ropes dismantling upper branches during a sectional tree removal',
    },
  },
  {
    id: 'faith-village-storm',
    category: 'storm-cleanup',
    categoryLabel: 'Storm Cleanup',
    title: 'Post-Squall Driveway & Canopy Limb Recovery',
    neighborhood: 'Faith Village · Wichita Falls',
    species: 'Native Pecan',
    scopeMetric: 'Same-Day Dispatch · 3.5 Tons Cleared',
    summary:
      'Cleared a split 18-inch pecan leader blocking a residential driveway after overnight high winds, balanced the remaining crown, and chipped all brush.',
    highlights: ['Driveway opened within 2 hours', 'Split stub cleanly pruned', 'Curbside logs stacked neatly'],
    image: {
      src: './images/work-3.jpg',
      alt: 'Tree cleanup crew feeding fallen storm branches into a residential wood chipper',
    },
  },
  {
    id: 'sheppard-stumps',
    category: 'stump-grinding',
    categoryLabel: 'Stump Grinding',
    title: 'Triple Front-Yard Stump & Root Flare Grinding',
    neighborhood: 'Sheppard AFB Corridor · Wichita Falls',
    species: 'Red Oak & Mulberry',
    scopeMetric: '3 Stumps · 8 in. Below Grade',
    summary:
      'Ground out three long-standing stumps and raised surface roots damaging mower blades, leaving clean level mulch beds ready for Bermuda sod.',
    highlights: ['Utility lines marked prior', 'Surface roots chased', 'Sidewalk swept spotless'],
    image: {
      src: './images/work-4.jpg',
      alt: 'Freshly ground residential tree stump leveled with clean wood chips on green lawn',
    },
  },
  {
    id: 'burkburnett-pecan-grove',
    category: 'crown-pruning',
    categoryLabel: 'Trimming & Care',
    title: 'Storm-Weight Reduction on Heritage Pecan',
    neighborhood: 'Burkburnett · Wichita County',
    species: 'Mature Pecan (58 ft)',
    scopeMetric: '45-ft Canopy Reach · 100% Haul-Off',
    summary:
      'Removed heavy dead limbs and thinned end-weight along extended lateral branches to protect an outdoor patio and metal shop roof.',
    highlights: ['Controlled limb lowering', 'Balanced canopy symmetry', 'Zero debris left behind'],
    image: {
      src: './images/work-5.jpg',
      alt: 'Healthy mature pecan tree canopy with bright green foliage against clear blue sky',
    },
  },
  {
    id: 'iowa-park-cottonwood',
    category: 'tree-removal',
    categoryLabel: 'Tree Removal',
    title: 'Declining Cottonwood Takedown & Stump Grind',
    neighborhood: 'Iowa Park · Wichita County',
    species: 'Plains Cottonwood (60 ft)',
    scopeMetric: 'Full Removal + Stump · 1.5 Days',
    summary:
      'Removed a brittle, top-dying cottonwood beside a residential fence line and ground the 38-inch stump down below soil grade.',
    highlights: ['Fence panels untouched', '38-inch stump cleared', 'Full yard cleanup'],
    image: {
      src: './images/work-6.jpg',
      alt: 'Large freshly felled tree trunk showing clean chainsaw notch and felling cut',
    },
  },
  {
    id: 'lakeside-storm-limbs',
    category: 'storm-cleanup',
    categoryLabel: 'Storm Cleanup',
    title: 'High-Wind Oak Hanger Clearing & Roof Relief',
    neighborhood: 'Lakeside City · Wichita County',
    species: 'Post Oak',
    scopeMetric: 'Emergency Dispatch · Zero Roof Damage',
    summary:
      'Rigged and lowered two storm-cracked post oak limbs suspended above a residential roof ridge, then chipped and hauled all fallen brush.',
    highlights: ['Roof shingles protected', 'Hangers safely lowered', 'Driveway blown clean'],
    image: {
      src: './images/work-7.jpg',
      alt: 'Storm-topped tree trunk secured with rigging lines and ground safety spotter in hard hat',
    },
  },
  {
    id: 'holliday-stump-clearing',
    category: 'stump-grinding',
    categoryLabel: 'Stump Grinding',
    title: 'Backyard Stump Grind & Fence-Line Brush Clearing',
    neighborhood: 'Holliday · Wichita County',
    species: 'Mesquite & Hackberry',
    scopeMetric: '4 Stumps · Fence Line Opened',
    summary:
      'Ground four old backyard stumps below grade and cleared overgrown mesquite saplings along the back fence so a new privacy fence could be set.',
    highlights: ['Narrow gate access', 'Surface roots leveled', 'Ready for fence posts'],
    image: {
      src: './images/work-8.jpg',
      alt: 'Tracked commercial stump grinder grinding a yard stump next to fresh wood chips',
    },
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const TREE_CARE_FAQS: FaqItem[] = [
  {
    question: 'Do you offer free on-site estimates in Wichita Falls?',
    answer:
      "Yes. Call 940-730-3338 or build your scope on our Contact page, and Greg will walk your property in person to give you a clear, written price with zero pressure.",
  },
  {
    question: 'What happens to the branches, logs, and sawdust when you finish?',
    answer:
      'Standard jobs include chipping all brush, hauling off debris, and raking/blowing driveways and lawns clean. If you want logs cut to firewood length and stacked, just let us know during the estimate.',
  },
  {
    question: 'When is the safest time to prune oak trees in North Texas?',
    answer:
      'Dormant winter months (late fall through January) are ideal for major oak pruning to reduce oak wilt beetle activity. When emergency or clearance cuts are needed in warmer months, we paint fresh oak wounds immediately.',
  },
  {
    question: 'How deep do you grind stumps?',
    answer:
      'We typically grind stumps 6 to 10 inches below grade and chase major surface roots, giving you plenty of depth for topsoil, grass seed, or sod.',
  },
];
