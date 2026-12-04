export const STUDIO_IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_1796355925879.jpg',
  aboutEditorial: '/src/assets/images/about_editorial_suite_1796355926652.jpg',
  bedroomSanctuary: '/src/assets/images/portfolio_bedroom_sanctuary_1796355926539.jpg',
  modularKitchen: '/src/assets/images/portfolio_modular_kitchen_1796355926621.jpg',
  bareShell: '/src/assets/images/before_after_bare_shell_1796355928354.jpg',
  finishedLuxury: '/src/assets/images/before_after_finished_luxury_1796355927866.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  scope: string[];
  spatialFocus: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-interior-design',
    number: '01',
    title: 'Residential Interior Design',
    shortTitle: 'Residential Interiors',
    description:
      'Beautiful, functional and personalized residential spaces designed around individual lifestyles.',
    scope: [
      'Complete residence spatial layout & circulation planning',
      'Custom millwork, wall paneling & ceiling architecture',
      'Curated furniture, upholstery, lighting & textile styling',
    ],
    spatialFocus: 'Villas, Bungalows & Luxury Apartments in Gandhinagar',
    image: STUDIO_IMAGES.heroLiving,
    imageAlt: 'Warm contemporary luxury residential living space with bespoke wood and soft linen textures',
  },
  {
    id: 'commercial-interior-design',
    number: '02',
    title: 'Commercial Interior Design',
    shortTitle: 'Commercial Interiors',
    description:
      'Professional and sophisticated environments designed to reflect business identity and purpose.',
    scope: [
      'Executive suites, reception lounges & collaborative studios',
      'Acoustic zoning, ambient lighting & brand-aligned finishes',
      'Durable architectural surfaces tailored for daily operations',
    ],
    spatialFocus: 'Boutique Offices, Studios & Client Lounges',
    image: STUDIO_IMAGES.aboutEditorial,
    imageAlt: 'Architectural foyer and executive meeting suite with fluted oak paneling and stone plinth',
  },
  {
    id: 'living-room-design',
    number: '03',
    title: 'Living Room Design',
    shortTitle: 'Living Room Design',
    description:
      'Elegant living spaces combining comfort, aesthetics and thoughtful furniture arrangements.',
    scope: [
      'Conversational seating layouts & proportional focal walls',
      'Layered cove, accent & task lighting ambience',
      'Custom media consoles, stone tables & tailored drapery',
    ],
    spatialFocus: 'Formal Drawing Rooms & Family Lounges',
    image: STUDIO_IMAGES.finishedLuxury,
    imageAlt: 'Sunlit luxury living room with curved ivory sofa and recessed warm cove lighting',
  },
  {
    id: 'bedroom-design',
    number: '04',
    title: 'Bedroom Design',
    shortTitle: 'Bedroom Design',
    description:
      'Peaceful and luxurious bedrooms with beautiful materials, lighting and refined detailing.',
    scope: [
      'Custom upholstered headboards & timber accent walls',
      'Integrated wardrobe architecture & dressing nooks',
      'Soft dimmed bedside illumination & serene color palettes',
    ],
    spatialFocus: 'Primary Suites & Guest Sanctuaries',
    image: STUDIO_IMAGES.bedroomSanctuary,
    imageAlt: 'Peaceful luxury bedroom suite with fluted walnut wall and ivory linen upholstery',
  },
  {
    id: 'modular-kitchen-design',
    number: '05',
    title: 'Modular Kitchen Design',
    shortTitle: 'Modular Kitchens',
    description:
      'Functional and aesthetically balanced kitchens with modern layouts and smart storage concepts.',
    scope: [
      'Ergonomic work-triangle layouts & island configurations',
      'Seamless matte cabinetry & soft-close hardware systems',
      'Heat-resistant stone countertops & under-cabinet lighting',
    ],
    spatialFocus: 'Island Kitchens, Parallel & L-Shaped Layouts',
    image: STUDIO_IMAGES.modularKitchen,
    imageAlt: 'Contemporary beige modular kitchen with Taj Mahal quartzite waterfall island',
  },
  {
    id: '3d-interior-visualization',
    number: '06',
    title: '3D Interior Visualization',
    shortTitle: '3D Visualization',
    description:
      'Detailed visual concepts that help clients experience proposed interiors before execution.',
    scope: [
      'Photorealistic daylight & evening lighting simulations',
      'True-to-scale material, grain & stone veining previews',
      'Multiple camera perspectives for confident decision-making',
    ],
    spatialFocus: 'Pre-Execution Visual Clarity',
    image: STUDIO_IMAGES.bareShell,
    imageAlt: 'Architectural spatial shell study demonstrating pre-execution interior transformation planning',
  },
  {
    id: 'space-planning',
    number: '07',
    title: 'Space Planning',
    shortTitle: 'Space Planning',
    description:
      'Intelligent layouts that improve movement, usability, comfort and functionality.',
    scope: [
      'Measured floor plans & ergonomic clearance optimization',
      'Zoning for privacy, natural ventilation & daylight flow',
      'Furniture scale balancing & concealed storage integration',
    ],
    spatialFocus: 'Flow, Proportion & Everyday Usability',
    image: STUDIO_IMAGES.aboutEditorial,
    imageAlt: 'Harmonious dining and entry axis showing clear architectural circulation',
    imagePosition: 'object-bottom',
  },
  {
    id: 'design-and-execution',
    number: '08',
    title: 'Design & Execution',
    shortTitle: 'Design & Execution',
    description:
      'A coordinated approach to transforming interior design concepts into finished spaces.',
    scope: [
      'End-to-end design documentation & site coordination',
      'Material sourcing, finish inspections & carpentry alignment',
      'Final styling, lighting calibration & turnkey handover',
    ],
    spatialFocus: 'Coordinated Concept-to-Handover Delivery',
    image: STUDIO_IMAGES.heroLiving,
    imageAlt: 'Finished residential living space showcasing cohesive carpentry, lighting, and styling execution',
    imagePosition: 'object-right',
  },
];

export type PortfolioCategory =
  | 'ALL PROJECTS'
  | 'LIVING ROOM'
  | 'BEDROOM'
  | 'KITCHEN'
  | 'COMMERCIAL SPACES';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'ALL PROJECTS',
  'LIVING ROOM',
  'BEDROOM',
  'KITCHEN',
  'COMMERCIAL SPACES',
];

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'ALL PROJECTS'>;
  subtitle: string;
  description: string;
  designDirection: string;
  materials: string[];
  inspirationLabel: string;
  coverImage: string;
  coverAlt: string;
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
  featured?: boolean;
}

/**
 * Reusable project template: append new verified projects here as the studio portfolio expands.
 * Current visuals are explicitly labeled as Design Inspiration / Concept Studies.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'surya-pavilion-living',
    title: 'The Travertine & Teak Pavilion',
    category: 'LIVING ROOM',
    subtitle: 'Design Inspiration · Concept Study 01',
    description:
      'An expansive living volume anchored by a sculptural solid teak credenza, curved ivory bouclé seating, and soft cove-lit ceiling planes that filter golden afternoon light.',
    designDirection:
      'Layered natural textures—honed travertine, raw woven jute, and sheer floor-to-ceiling linen—create an unhurried sanctuary tailored for contemporary Indian living.',
    materials: ['Honed Travertine', 'Sculpted Teak', 'Ivory Bouclé', 'Limewash Plaster'],
    inspirationLabel: 'Design Inspiration / Concept Demonstration',
    coverImage: STUDIO_IMAGES.heroLiving,
    coverAlt: 'Luxury living room inspiration study featuring curved cream sofa and carved wood credenza',
    featured: true,
    gallery: [
      {
        src: STUDIO_IMAGES.heroLiving,
        alt: 'Main living lounge perspective with sheer drapes and warm cove lighting',
        caption: 'Primary Lounge Perspective — Daylight & Curved Seating Balance',
      },
      {
        src: STUDIO_IMAGES.finishedLuxury,
        alt: 'Alternative living room angle showing travertine round coffee table and art wall',
        caption: 'Secondary Angle — Minimalist Art Wall & Console Composition',
      },
    ],
  },
  {
    id: 'serene-walnut-suite',
    title: 'The Fluted Walnut Sanctuary',
    category: 'BEDROOM',
    subtitle: 'Design Inspiration · Concept Study 02',
    description:
      'A tranquil primary bedroom designed around vertical fluted walnut timber, an extended ivory linen headboard, and warm alabaster pendant illumination.',
    designDirection:
      'Vertical timber rhythm draws the eye upward while muted oatmeal textiles and travertine drum tables maintain visual calm from dawn to dusk.',
    materials: ['Fluted American Walnut', 'Organic Linen', 'Alabaster Brass', 'Travertine Stone'],
    inspirationLabel: 'Design Inspiration / Concept Demonstration',
    coverImage: STUDIO_IMAGES.bedroomSanctuary,
    coverAlt: 'Luxury bedroom concept study with fluted walnut paneling and alabaster pendants',
    gallery: [
      {
        src: STUDIO_IMAGES.bedroomSanctuary,
        alt: 'Primary bedroom headboard wall with warm alabaster pendants',
        caption: 'Sleeping Zone — Fluted Timber Rhythm & Soft Morning Light',
      },
      {
        src: STUDIO_IMAGES.aboutEditorial,
        alt: 'Adjacent foyer material transition in warm timber and stone',
        caption: 'Suite Threshold — Material Continuity in Timber & Vein-Cut Marble',
      },
    ],
  },
  {
    id: 'monolith-quartzite-kitchen',
    title: 'Cashmere & Quartzite Atelier',
    category: 'KITCHEN',
    subtitle: 'Design Inspiration · Concept Study 03',
    description:
      'A refined modular kitchen balancing seamless matte cashmere cabinetry with a monolithic honed quartzite waterfall island and fluted oak breakfast counter.',
    designDirection:
      'Integrated appliances and concealed warm LED strips keep prep surfaces uncluttered while brushed champagne brass fixtures lend quiet warmth.',
    materials: ['Matte Cashmere Lacquer', 'Honed Quartzite', 'Fluted White Oak', 'Brushed Brass'],
    inspirationLabel: 'Design Inspiration / Concept Demonstration',
    coverImage: STUDIO_IMAGES.modularKitchen,
    coverAlt: 'Modern luxury modular kitchen concept with waterfall island and warm cabinetry',
    gallery: [
      {
        src: STUDIO_IMAGES.modularKitchen,
        alt: 'Full kitchen view with matte cabinetry and waterfall island',
        caption: 'Culinary Island — Seamless Storage & Under-Cabinet Illumination',
      },
      {
        src: STUDIO_IMAGES.aboutEditorial,
        alt: 'Adjacent formal dining room with linen chairs and oak framing',
        caption: 'Dining Connection — Visual Flow From Kitchen to Table',
      },
    ],
  },
  {
    id: 'atelier-foyer-lounge',
    title: 'Fluted Oak Executive Gallery',
    category: 'COMMERCIAL SPACES',
    subtitle: 'Design Inspiration · Concept Study 04',
    description:
      'A refined commercial reception and client consultation lounge defined by architectural oak battens, a veined marble plinth, and terrazzo flooring with brass inlays.',
    designDirection:
      'Designed to communicate quiet authority and hospitality the moment guests step inside, pairing tactile stone surfaces with acoustic timber detailing.',
    materials: ['Architectural Oak', 'Calacatta Marble', 'Brass Inlay Terrazzo', 'Tailored Linen'],
    inspirationLabel: 'Design Inspiration / Concept Demonstration',
    coverImage: STUDIO_IMAGES.aboutEditorial,
    coverAlt: 'Commercial foyer and lounge inspiration with oak battens and marble console',
    gallery: [
      {
        src: STUDIO_IMAGES.aboutEditorial,
        alt: 'Reception foyer and meeting table with oak paneling',
        caption: 'Arrival Axis — Architectural Marble Console & Client Lounge',
      },
      {
        src: STUDIO_IMAGES.finishedLuxury,
        alt: 'Client hospitality lounge area with warm cove lighting',
        caption: 'Hospitality Lounge — Calm Seating for Design Presentations',
      },
    ],
  },
  {
    id: 'horizon-balcony-salon',
    title: 'Warm Limewash Residence Lounge',
    category: 'LIVING ROOM',
    subtitle: 'Design Inspiration · Concept Study 05',
    description:
      'An airy open-plan living salon framed by wide-plank oak floors, hand-troweled limewash walls, and generous daylight opening onto a landscaped terrace.',
    designDirection:
      'Low-slung curved upholstery preserves unobstructed sightlines toward the outdoors while blackened wood accents anchor the architectural perimeter.',
    materials: ['Mineral Limewash', 'Wide-Plank Oak', 'Blackened Ash', 'Woven Jute'],
    inspirationLabel: 'Design Inspiration / Concept Demonstration',
    coverImage: STUDIO_IMAGES.finishedLuxury,
    coverAlt: 'Open plan living salon concept with curved sofa and terrace daylight',
    gallery: [
      {
        src: STUDIO_IMAGES.finishedLuxury,
        alt: 'Completed luxury living room concept view',
        caption: 'Completed Concept — Soft Daylight & Architectural Cove Ceiling',
      },
      {
        src: STUDIO_IMAGES.bareShell,
        alt: 'Structural bare shell reference prior to interior execution',
        caption: 'Pre-Design Shell — Structural Spatial Baseline',
      },
    ],
  },
];

export interface TransformationItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  afterImage: string;
  isConceptOverlayStudy: boolean;
  description: string;
  keyChanges: string[];
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'living-transformation',
    category: 'Living Room Transformation',
    title: 'Bare Structural Shell to Warm Living Sanctuary',
    subtitle: 'Demonstration Comparison · Bare Concrete to Finished Luxury Interior',
    beforeLabel: 'BEFORE · BARE SHELL',
    afterLabel: 'AFTER · FINISHED CONCEPT',
    beforeImage: STUDIO_IMAGES.bareShell,
    afterImage: STUDIO_IMAGES.finishedLuxury,
    isConceptOverlayStudy: false,
    description:
      'Comparing an unfinished cement-plastered residential shell against a completed luxury concept with limewash walls, recessed cove lighting, oak flooring, and curved seating.',
    keyChanges: [
      'Recessed false ceiling with warm 2700K indirect cove illumination',
      'Hand-troweled ivory limewash walls replacing raw cement plaster',
      'Wide-plank natural oak flooring and acoustic linen drapery',
    ],
  },
  {
    id: 'bedroom-transformation',
    category: 'Bedroom Transformation',
    title: 'Unfinished Architectural Volume to Primary Suite',
    subtitle: 'Demonstration Study · Monochrome Structural Framing vs. Finished Palette',
    beforeLabel: 'BEFORE · STRUCTURAL STUDY',
    afterLabel: 'AFTER · FINISHED CONCEPT',
    beforeImage: STUDIO_IMAGES.bedroomSanctuary,
    afterImage: STUDIO_IMAGES.bedroomSanctuary,
    isConceptOverlayStudy: true,
    description:
      'Illustrating how fluted walnut wall paneling, alabaster pendants, and warm upholstered textures transform an unstyled architectural shell into a serene retreat.',
    keyChanges: [
      'Full-height fluted walnut paneling anchoring the sleeping zone',
      'Suspended alabaster lighting freeing travertine bedside tables',
      'Layered organic linen textiles softening acoustic & visual lines',
    ],
  },
  {
    id: 'kitchen-transformation',
    category: 'Kitchen Transformation',
    title: 'Spatial Grid to Monolithic Quartzite Kitchen',
    subtitle: 'Demonstration Study · Raw Layout Geometry vs. Material Execution',
    beforeLabel: 'BEFORE · SPATIAL STUDY',
    afterLabel: 'AFTER · FINISHED CONCEPT',
    beforeImage: STUDIO_IMAGES.modularKitchen,
    afterImage: STUDIO_IMAGES.modularKitchen,
    isConceptOverlayStudy: true,
    description:
      'Demonstrating the shift from raw modular layout planning to a seamless cashmere cabinetry system with a waterfall quartzite island and integrated task lighting.',
    keyChanges: [
      'Floor-to-ceiling matte cabinetry maximizing concealed storage',
      'Monolithic Taj Mahal quartzite island with fluted wood seating',
      'Warm linear LED illumination highlighting natural stone veining',
    ],
  },
  {
    id: 'complete-home-transformation',
    category: 'Complete Home Transformation',
    title: 'Architectural Concept to Cohesive Residence',
    subtitle: 'Demonstration Study · Envelope Linework vs. Turnkey Living Experience',
    beforeLabel: 'BEFORE · CONCEPT GRID',
    afterLabel: 'AFTER · FINISHED CONCEPT',
    beforeImage: STUDIO_IMAGES.heroLiving,
    afterImage: STUDIO_IMAGES.heroLiving,
    isConceptOverlayStudy: true,
    description:
      'Showcasing how coordinated space planning, custom millwork, lighting design, and material curation unite every zone of a modern home.',
    keyChanges: [
      'Unified warm beige, natural teak, and stone material language',
      'Balanced conversational zones preserving indoor-outdoor views',
      'Tailored window treatments calibrating natural daylight',
    ],
  },
];

export interface PhilosophyDetail {
  id: string;
  number: string;
  title: string;
  materialNote: string;
  description: string;
  swatchGradient: string;
  accentTone: string;
}

export const SIGNATURE_DETAILS: PhilosophyDetail[] = [
  {
    id: 'material-harmony',
    number: '01',
    title: 'Material Harmony',
    materialNote: 'Travertine · Natural Teak · Limewash',
    description:
      'Honest natural stones, timber grains, and mineral plasters composed so every surface ages with quiet grace.',
    swatchGradient: 'from-[#E8DFD0] via-[#D8CCB8] to-[#BFA98A]',
    accentTone: '#96836D',
  },
  {
    id: 'lighting-ambience',
    number: '02',
    title: 'Lighting & Ambience',
    materialNote: '2700K Cove Glow · Alabaster · Daylight',
    description:
      'Layered architectural illumination that sculpts volume by night while celebrating filtered natural sunlight by day.',
    swatchGradient: 'from-[#F1ECE3] via-[#E5D3B3] to-[#C6A875]',
    accentTone: '#C6A875',
  },
  {
    id: 'spatial-balance',
    number: '03',
    title: 'Spatial Balance',
    materialNote: 'Proportion · Sightlines · Negative Space',
    description:
      'Measured circulation paths and intentional breathing room ensuring every room feels effortless and unhurried.',
    swatchGradient: 'from-[#FAF9F6] via-[#E8DFD0] to-[#D1C6B4]',
    accentTone: '#777268',
  },
  {
    id: 'furniture-selection',
    number: '04',
    title: 'Furniture Selection',
    materialNote: 'Curved Silhouettes · Custom Joinery',
    description:
      'Sculptural silhouettes and bespoke cabinetry proportioned precisely to each room’s architectural scale.',
    swatchGradient: 'from-[#D6C7B2] via-[#B49E82] to-[#8C7860]',
    accentTone: '#96836D',
  },
  {
    id: 'texture-finishes',
    number: '05',
    title: 'Texture & Finishes',
    materialNote: 'Bouclé · Fluted Timber · Brushed Brass',
    description:
      'Tactile contrast between matte plaster, ribbed wood fluting, woven upholstery, and understated metallic hardware.',
    swatchGradient: 'from-[#E6DDD0] via-[#C6A875]/60 to-[#96836D]/60',
    accentTone: '#C6A875',
  },
  {
    id: 'architectural-details',
    number: '06',
    title: 'Architectural Details',
    materialNote: 'Shadow Gaps · Mitered Stone · Inlays',
    description:
      'Precision junctions, recessed skirting lines, and clean shadow gaps where craftsmanship reveals itself up close.',
    swatchGradient: 'from-[#3D3A31] via-[#292720] to-[#1D1C17]',
    accentTone: '#C6A875',
  },
];

export interface WhyStudioPoint {
  number: string;
  title: string;
  description: string;
}

export const WHY_JIYA_POINTS: WhyStudioPoint[] = [
  {
    number: '01',
    title: 'Personalized Design Approach',
    description:
      'Every project begins by listening carefully to how you live, work, host, and unwind—never forcing a preset template.',
  },
  {
    number: '02',
    title: 'Creative Space Planning',
    description:
      'Smart spatial layouts that maximize natural light, storage efficiency, and smooth everyday movement across every square foot.',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    description:
      'From joinery proportions to lighting placement and fabric weaves, subtle refinements elevate the entire atmosphere.',
  },
  {
    number: '04',
    title: 'Modern & Timeless Concepts',
    description:
      'Warm contemporary aesthetics grounded in enduring proportions rather than short-lived decorative trends.',
  },
  {
    number: '05',
    title: 'Quality-Focused Execution',
    description:
      'Disciplined coordination across drawings, material selection, and site finishing so the built space honors the design.',
  },
  {
    number: '06',
    title: 'Client-Centric Service',
    description:
      'Transparent communication, accessible consultations in Gandhinagar, and collaborative clarity at every milestone.',
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const DESIGN_PROCESS: ProcessStage[] = [
  {
    step: '01',
    title: 'Initial Consultation',
    description: 'Understanding client requirements, spatial aspirations, and everyday lifestyle.',
    deliverable: 'Project Brief & Site Assessment',
  },
  {
    step: '02',
    title: 'Concept & Planning',
    description: 'Developing the aesthetic design direction and functional architectural layout.',
    deliverable: 'Space Plans & Mood Direction',
  },
  {
    step: '03',
    title: 'Design Presentation',
    description: 'Presenting the proposed interior concepts, zoning, and visual compositions.',
    deliverable: 'Interactive Concept Walkthrough',
  },
  {
    step: '04',
    title: '3D Visualization',
    description: 'Creating realistic visual representations to preview lighting, scale, and form.',
    deliverable: 'Photorealistic 3D Views',
  },
  {
    step: '05',
    title: 'Material Selection',
    description: 'Selecting cohesive colors, textures, natural stones, veneers, and hardware finishes.',
    deliverable: 'Curated Finish & Fixture Schedule',
  },
  {
    step: '06',
    title: 'Final Execution & Handover',
    description: 'Coordinating site craftsmanship, styling, and the final transformation of your space.',
    deliverable: 'Finished Interior Handover',
  },
];

export const INSTAGRAM_FRAMES = [
  {
    id: 'ig-1',
    image: STUDIO_IMAGES.heroLiving,
    alt: 'Warm contemporary living room interior showcase',
    caption: 'Warm Neutrals & Sculptural Wood',
  },
  {
    id: 'ig-2',
    image: STUDIO_IMAGES.aboutEditorial,
    alt: 'Fluted oak paneling and marble console detail',
    caption: 'Tactile Stone & Fluted Oak',
  },
  {
    id: 'ig-3',
    image: STUDIO_IMAGES.bedroomSanctuary,
    alt: 'Calm primary bedroom interior concept',
    caption: 'Serene Primary Suite Study',
  },
  {
    id: 'ig-4',
    image: STUDIO_IMAGES.modularKitchen,
    alt: 'Modern modular kitchen with waterfall stone island',
    caption: 'Monolithic Quartzite Kitchen',
  },
  {
    id: 'ig-5',
    image: STUDIO_IMAGES.finishedLuxury,
    alt: 'Cove lit luxury living space with sheer linen curtains',
    caption: 'Soft Cove Lighting & Linen',
  },
  {
    id: 'ig-6',
    image: STUDIO_IMAGES.aboutEditorial,
    alt: 'Curated architectural dining corner',
    caption: 'Details in Brass & Terrazzo',
    position: 'object-bottom',
  },
];

export const PROJECT_TYPES = [
  'Residential Interior',
  'Commercial Interior',
  'Living Room',
  'Bedroom',
  'Modular Kitchen',
  '3D Visualization',
  'Complete Interior Design',
  'Other',
] as const;
