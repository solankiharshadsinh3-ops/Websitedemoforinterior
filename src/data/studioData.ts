export interface MediaAsset {
  basePath: string;
  width: number;
  height: number;
}

export const STUDIO_MEDIA = {
  // Real Studio Brand Reception Wall & Cropped Monogram Logo
  studioBrandWall: {
    basePath: '/assets/curated/studio_brand_wall',
    width: 431,
    height: 228,
  },
  studioLogoMark: {
    basePath: '/assets/curated/studio_logo_mark',
    width: 156,
    height: 156,
  },

  // Signature Multi-Angle Residence (Living + Dining)
  residenceLivingTv: {
    basePath: '/assets/curated/residence_living_tv',
    width: 1080,
    height: 821,
  },
  residenceLivingSofa: {
    basePath: '/assets/curated/residence_living_sofa',
    width: 1080,
    height: 821,
  },
  residenceLivingWide: {
    basePath: '/assets/curated/residence_living_wide',
    width: 1080,
    height: 821,
  },
  residenceDiningView: {
    basePath: '/assets/curated/residence_dining_view',
    width: 1080,
    height: 821,
  },

  // Living Room & Lounge Studies
  livingWarmBeige: {
    basePath: '/assets/curated/living_warm_beige',
    width: 598,
    height: 605,
  },
  livingFlutedCeiling: {
    basePath: '/assets/curated/living_fluted_ceiling',
    width: 554,
    height: 284,
  },
  livingChandelierSalon: {
    basePath: '/assets/curated/living_chandelier_salon',
    width: 544,
    height: 264,
  },

  // Bedroom Suites
  bedroomMedallionSuite: {
    basePath: '/assets/curated/bedroom_medallion_suite',
    width: 765,
    height: 1020,
  },
  bedroomLuxurySanctuary: {
    basePath: '/assets/curated/bedroom_luxury_sanctuary',
    width: 765,
    height: 1020,
  },
  bedroomFloralArch: {
    basePath: '/assets/curated/bedroom_floral_arch',
    width: 781,
    height: 753,
  },
  bedroomCharcoalArch: {
    basePath: '/assets/curated/bedroom_charcoal_arch',
    width: 690,
    height: 743,
  },
  bedroomChildrenStudy: {
    basePath: '/assets/curated/bedroom_children_study',
    width: 568,
    height: 326,
  },
  bedroomArchBlush: {
    basePath: '/assets/curated/bedroom_arch_blush',
    width: 378,
    height: 502,
  },
  bedroomArchButterfly: {
    basePath: '/assets/curated/bedroom_arch_butterfly',
    width: 378,
    height: 502,
  },
  bedroomArchBotanical: {
    basePath: '/assets/curated/bedroom_arch_botanical',
    width: 378,
    height: 502,
  },
  bedroomArchBlue: {
    basePath: '/assets/curated/bedroom_arch_blue',
    width: 378,
    height: 502,
  },

  // Modular Kitchens
  kitchenSageTaupe: {
    basePath: '/assets/curated/kitchen_sage_taupe',
    width: 673,
    height: 482,
  },
  kitchenSageLshape: {
    basePath: '/assets/curated/kitchen_sage_lshape',
    width: 642,
    height: 486,
  },

  // Wall Designs, Materials & Traditional Spaces
  wallHeadboardPanel: {
    basePath: '/assets/curated/wall_headboard_panel',
    width: 294,
    height: 314,
  },
  wallMinimalShelf: {
    basePath: '/assets/curated/wall_minimal_shelf',
    width: 294,
    height: 314,
  },
  wallGeometricTexture: {
    basePath: '/assets/curated/wall_geometric_texture',
    width: 288,
    height: 318,
  },
  wallMouldingFrames: {
    basePath: '/assets/curated/wall_moulding_frames',
    width: 288,
    height: 314,
  },
  traditionalWoodMandir: {
    basePath: '/assets/curated/traditional_wood_mandir',
    width: 272,
    height: 262,
  },
  traditionalMarbleMandir: {
    basePath: '/assets/curated/traditional_marble_mandir',
    width: 274,
    height: 262,
  },
  materialMarbleSlabs: {
    basePath: '/assets/curated/material_marble_slabs',
    width: 690,
    height: 305,
  },
  processTurnkeyCutaway: {
    basePath: '/assets/curated/process_turnkey_cutaway',
    width: 546,
    height: 340,
  },

  // Structural Bare Shell -> Finished Luxury Reference Pair for Slider Tab 1
  bareShell: {
    basePath: '/assets/curated/before_after_bare_shell',
    width: 1376,
    height: 768,
  },
  finishedLuxury: {
    basePath: '/assets/curated/before_after_finished_luxury',
    width: 1376,
    height: 768,
  },
} as const satisfies Record<string, MediaAsset>;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  scope: string[];
  spatialFocus: string;
  image: MediaAsset;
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
    image: STUDIO_MEDIA.residenceLivingTv,
    imageAlt: 'Jiya Interior Design Studio living and dining 3D residential interior design with marble TV feature wall',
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
    image: STUDIO_MEDIA.livingChandelierSalon,
    imageAlt: 'Architectural lounge featuring sculptural spiral chandelier and geometric wall paneling',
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
    image: STUDIO_MEDIA.livingWarmBeige,
    imageAlt: 'Warm beige and dark walnut living room design with soft drapery and natural textures',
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
    image: STUDIO_MEDIA.bedroomMedallionSuite,
    imageAlt: 'Primary bedroom suite with fluted wall paneling, backlit strips, and circular marble brass medallion',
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
    image: STUDIO_MEDIA.kitchenSageTaupe,
    imageAlt: 'Contemporary modular kitchen featuring wood and taupe cabinetry, fluted backsplash, and pendant lights',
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
    image: STUDIO_MEDIA.residenceDiningView,
    imageAlt: 'Photorealistic 3D interior visualization of marble dining suite and backlit display cabinetry',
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
    image: STUDIO_MEDIA.processTurnkeyCutaway,
    imageAlt: '3D architectural spatial cutaway model over CAD floor plans showing room zoning and structure',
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
    image: STUDIO_MEDIA.livingFlutedCeiling,
    imageAlt: 'Executed residential living space featuring wooden ceiling cove lighting and brass-inlaid wall paneling',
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
  coverImage: MediaAsset;
  coverAlt: string;
  gallery: {
    asset: MediaAsset;
    alt: string;
    caption: string;
  }[];
  featured?: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'signature-marble-residence',
    title: 'The Signature Residence — Living & Dining',
    category: 'LIVING ROOM',
    subtitle: '3D Visualization · Multi-Angle Study',
    description:
      'A cohesive open-plan living and dining visualization featuring veined marble feature walls, linear cove lighting, brass-trimmed glass cabinetry, and sculpted upholstered seating.',
    designDirection:
      'Continuous stone flooring and warm taupe cabinetry unify the formal lounge, dining suite, and media focal wall across every sightline.',
    materials: ['Bookmatched Marble', 'Warm Taupe Lacquer', 'Brushed Brass Profiles', 'Linear Cove LED'],
    inspirationLabel: 'Jiya Studio 3D Visualization',
    coverImage: STUDIO_MEDIA.residenceLivingTv,
    coverAlt: 'Open-plan 3D living and dining visualization with veined marble TV wall and chandelier',
    featured: true,
    gallery: [
      {
        asset: STUDIO_MEDIA.residenceLivingTv,
        alt: 'Media wall and dining view with backlit marble paneling',
        caption: 'Angle 01 — Media Feature Wall & Brass Display Cabinet',
      },
      {
        asset: STUDIO_MEDIA.residenceLivingWide,
        alt: 'Wide living room perspective showing sectional sofa and round mirror focal wall',
        caption: 'Angle 02 — Sectional Lounge & Accent Mirror Composition',
      },
      {
        asset: STUDIO_MEDIA.residenceLivingSofa,
        alt: 'Lounge perspective looking down the gallery corridor toward the media unit',
        caption: 'Angle 03 — Sofa Silhouette & Nesting Marble Tables',
      },
      {
        asset: STUDIO_MEDIA.residenceDiningView,
        alt: 'Close perspective of the marble dining table and terracotta upholstered chairs',
        caption: 'Angle 04 — Fluted Pedestal Marble Dining Suite',
      },
    ],
  },
  {
    id: 'brass-medallion-primary-suite',
    title: 'Brass Medallion & Fluted Primary Suite',
    category: 'BEDROOM',
    subtitle: '3D Visualization · Primary Bedroom',
    description:
      'A serene luxury bedroom anchored by symmetrical vertical wall fluting, recessed warm illumination, a circular marble-and-brass focal medallion, and curved upholstered bedding.',
    designDirection:
      'Soft greige tones and glowing architectural verticals balance the dramatic dual-ring pendant centerpiece above the bed.',
    materials: ['Fluted Wall Panels', 'Marble & Brass Inlay', 'Curved Upholstered Bed', 'Ring Chandelier'],
    inspirationLabel: 'Jiya Studio 3D Visualization',
    coverImage: STUDIO_MEDIA.bedroomMedallionSuite,
    coverAlt: 'Luxury primary bedroom with fluted taupe walls, backlit lines, and brass marble medallion',
    gallery: [
      {
        asset: STUDIO_MEDIA.bedroomMedallionSuite,
        alt: 'Primary suite centered on custom marble and brass circular medallion',
        caption: 'Primary Elevation — Symmetric Lighting & Fluted Joinery',
      },
      {
        asset: STUDIO_MEDIA.bedroomCharcoalArch,
        alt: 'Moody charcoal and blush circular backlit headboard bedroom',
        caption: 'Concept Variant — Charcoal & Blush Cove-Lit Arch',
      },
      {
        asset: STUDIO_MEDIA.bedroomChildrenStudy,
        alt: 'Contemporary guest and children bedroom with window bay seating',
        caption: 'Secondary Suite — Geometric Wall Art & Bay Window Lounge',
      },
    ],
  },
  {
    id: 'sage-oak-modular-kitchens',
    title: 'Sage, Taupe & Oak Modular Kitchens',
    category: 'KITCHEN',
    subtitle: 'Modular Kitchens · Concept Studies',
    description:
      'Clean matte modular kitchens pairing sage green and cashmere grey cabinetry with natural oak upper storage, fluted tile backsplashes, and integrated appliance towers.',
    designDirection:
      'Thoughtful work triangles and breakfast peninsulas maximize counter utility while keeping warm wood and stone tones effortless to maintain.',
    materials: ['Sage Matte Laminate', 'Peach Oak Woodgrain', 'Fluted Backsplash Tile', 'Quartz Countertops'],
    inspirationLabel: 'Modular Kitchen Study',
    coverImage: STUDIO_MEDIA.kitchenSageTaupe,
    coverAlt: 'Modern modular kitchen with taupe and oak cabinets, fluted backsplash, and glass pendant lights',
    gallery: [
      {
        asset: STUDIO_MEDIA.kitchenSageTaupe,
        alt: 'Parallel modular kitchen with wood overhead cabinets and dining nook',
        caption: 'Taupe & Oak Edition — Linear Task Lighting & Dining Table',
      },
      {
        asset: STUDIO_MEDIA.kitchenSageLshape,
        alt: 'L-shaped sage green modular kitchen with breakfast peninsula',
        caption: 'Sage & Oak Edition — L-Shaped Peninsula & Built-In Ovens',
      },
      {
        asset: STUDIO_MEDIA.materialMarbleSlabs,
        alt: 'Natural veined grey stone slab options for countertops and wall cladding',
        caption: 'Material Selection — Honed Veined Stone Surfaces',
      },
    ],
  },
  {
    id: 'arched-cove-bedroom-series',
    title: 'Arched Cove-Lit Bedroom Collection',
    category: 'BEDROOM',
    subtitle: 'Design Inspiration · Bespoke Headboards',
    description:
      'A curated study of curved architectural headboard arches illuminated with concealed perimeter LEDs, paired with botanical murals, fluted paneling, and custom side tables.',
    designDirection:
      'Arched geometry softens rectilinear bedrooms, turning the headboard wall into a glowing sculptural focal piece.',
    materials: ['Concealed Cove LED', 'Textured Wall Murals', 'Timber Fluting', 'Upholstered Linen'],
    inspirationLabel: 'Design Inspiration Study',
    coverImage: STUDIO_MEDIA.bedroomFloralArch,
    coverAlt: 'Bedroom featuring large illuminated floral arch headboard and fluted backdrop',
    gallery: [
      {
        asset: STUDIO_MEDIA.bedroomFloralArch,
        alt: 'Backlit floral arch bedroom with terracotta bedding',
        caption: 'Botanical Relief Arch — Warm Cove Perimeter Lighting',
      },
      {
        asset: STUDIO_MEDIA.bedroomArchBlush,
        alt: 'Blush and charcoal circular backlit arch bedroom',
        caption: 'Circular Halo Arch — Smoked Glass Pendant Trio',
      },
      {
        asset: STUDIO_MEDIA.bedroomArchBotanical,
        alt: 'Minimal sunrise botanical arch bedroom with rounded mirrors',
        caption: 'Sunrise Mural Arch — Framed Plaster Wall Molding',
      },
      {
        asset: STUDIO_MEDIA.bedroomArchBlue,
        alt: 'Powder blue fluted timber arch bedroom with oval ceiling cove',
        caption: 'Coastal Timber Arch — Fluted Headboard & Recessed Mirrors',
      },
    ],
  },
  {
    id: 'warm-lounge-chandelier-salon',
    title: 'Warm Timber Ceiling & Sculptural Lounge',
    category: 'LIVING ROOM',
    subtitle: '3D Visualization · Living Spaces',
    description:
      'Sophisticated living room studies combining timber-clad cove ceilings, brass-inlaid accent panels, geometric wall trim, and dramatic sculptural lighting fixtures.',
    designDirection:
      'Balancing rich espresso and warm beige seating against crisp architectural wall lines creates inviting spaces for hosting and relaxation.',
    materials: ['Veneer Ceiling Cladding', 'Brass Accent Strips', 'Dark Walnut Trim', 'Warm Beige Upholstery'],
    inspirationLabel: 'Living Room Concept Study',
    coverImage: STUDIO_MEDIA.livingFlutedCeiling,
    coverAlt: 'Living room with timber-clad recessed cove ceiling and brass-inlaid feature wall',
    gallery: [
      {
        asset: STUDIO_MEDIA.livingFlutedCeiling,
        alt: 'Wooden false ceiling with warm cove lighting and brass-accented grey feature wall',
        caption: 'Timber Ceiling Lounge — Brass-Inlaid Feature Wall',
      },
      {
        asset: STUDIO_MEDIA.livingChandelierSalon,
        alt: 'Double-height lounge with spiral chandelier and espresso sectional',
        caption: 'Sculptural Chandelier Salon — Geometric Wall Trim',
      },
      {
        asset: STUDIO_MEDIA.livingWarmBeige,
        alt: 'Warm beige and dark chocolate drapery living space',
        caption: 'Warm Neutrals Theme — Textured Drapery & Walnut Console',
      },
    ],
  },
  {
    id: 'luxury-fluted-bedroom-sanctuary',
    title: 'Serene Primary Bedroom — Fluted Panelling & Halo Lighting',
    category: 'BEDROOM',
    subtitle: 'Bespoke Bedroom Sanctuary · Primary Suite',
    description:
      'A calm, architecturally balanced primary bedroom showcasing tall fluted wall panels, warm vertical recessed illumination, a circular veined marble-and-brass focal medallion, and a wrap-around ivory upholstered headboard.',
    designDirection:
      'Layered cove lighting along the tray ceiling, dual brushed-gold ring chandeliers, and suspended bedside glow pendants establish an inviting sanctuary rhythm.',
    materials: ['Fluted Taupe Panelling', 'Veined Marble & Brass Medallion', 'Ivory Upholstered Headboard', 'Warm Cove & Ring Pendants'],
    inspirationLabel: 'Primary Bedroom Concept',
    coverImage: STUDIO_MEDIA.bedroomLuxurySanctuary,
    coverAlt: 'Serene luxury primary bedroom with fluted wall paneling, warm recessed vertical lighting, circular marble brass medallion, and dual-ring chandelier',
    gallery: [
      {
        asset: STUDIO_MEDIA.bedroomLuxurySanctuary,
        alt: 'Luxury primary bedroom with fluted taupe walls, glowing vertical lines, brass medallion, and dual-ring chandelier',
        caption: 'Primary Elevation — Fluted Panelling, Marble Medallion & Dual-Ring Chandelier',
      },
      {
        asset: STUDIO_MEDIA.wallHeadboardPanel,
        alt: 'Upholstered panelled headboard wall with warm linear backlit cove',
        caption: 'Headboard Detailing — Tufted Paneling & Warm Linear Cove',
      },
      {
        asset: STUDIO_MEDIA.bedroomCharcoalArch,
        alt: 'Moody charcoal and blush backlit arch bedroom concept',
        caption: 'Evening Mood Study — Backlit Cove Ring & Sculptural Side Lamps',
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
  beforeImage: MediaAsset;
  afterImage: MediaAsset;
  isConceptOverlayStudy: boolean;
  description: string;
  keyChanges: string[];
}

export const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'living-transformation',
    category: 'Living Room Transformation',
    title: 'Bare Structural Shell to Warm Living Sanctuary',
    subtitle: 'Demonstration Comparison · Bare Concrete to Finished Concept',
    beforeLabel: 'BEFORE · BARE SHELL',
    afterLabel: 'AFTER · FINISHED CONCEPT',
    beforeImage: STUDIO_MEDIA.bareShell,
    afterImage: STUDIO_MEDIA.finishedLuxury,
    isConceptOverlayStudy: false,
    description:
      'Comparing an unfinished cement-plastered residential shell against a completed luxury living room with limewash walls, recessed cove lighting, oak flooring, and curved seating.',
    keyChanges: [
      'Recessed false ceiling with warm 2700K indirect cove illumination',
      'Hand-troweled ivory limewash walls replacing raw cement plaster',
      'Wide-plank natural oak flooring and acoustic linen drapery',
    ],
  },
  {
    id: 'bedroom-transformation',
    category: 'Bedroom Transformation',
    title: 'Structural Elevation to Brass Medallion Suite',
    subtitle: 'Studio 3D Concept Study · Raw Structural Grid vs. Finished Execution',
    beforeLabel: 'BEFORE · STRUCTURAL STUDY',
    afterLabel: 'AFTER · 3D VISUALIZATION',
    beforeImage: STUDIO_MEDIA.bedroomMedallionSuite,
    afterImage: STUDIO_MEDIA.bedroomMedallionSuite,
    isConceptOverlayStudy: true,
    description:
      'Illustrating how vertical wall fluting, concealed warm cove channels, and a custom marble-and-brass focal medallion transform a bare bedroom wall into a refined sanctuary.',
    keyChanges: [
      'Full-height vertical wall fluting with recessed linear LED strips',
      'Custom circular bookmatched marble and brushed brass wall medallion',
      'Suspended dual-ring chandelier and curved upholstered bed frame',
    ],
  },
  {
    id: 'kitchen-transformation',
    category: 'Kitchen Transformation',
    title: 'Spatial Grid to Sage & Oak Modular Kitchen',
    subtitle: 'Studio Concept Study · Raw Layout Geometry vs. Material Execution',
    beforeLabel: 'BEFORE · SPATIAL STUDY',
    afterLabel: 'AFTER · FINISHED CONCEPT',
    beforeImage: STUDIO_MEDIA.kitchenSageLshape,
    afterImage: STUDIO_MEDIA.kitchenSageLshape,
    isConceptOverlayStudy: true,
    description:
      'Demonstrating the transformation from raw spatial zoning into an ergonomic L-shaped modular kitchen with sage cabinetry, peach oak overheads, and breakfast counter seating.',
    keyChanges: [
      'Floor-to-ceiling modular cabinetry maximizing concealed appliance storage',
      'Breakfast peninsula anchored in warm oak grain and matte black accents',
      'Under-cabinet warm linear LED strips over fluted ceramic backsplash',
    ],
  },
  {
    id: 'complete-home-transformation',
    category: 'Complete Home Transformation',
    title: 'Architectural Concept to Cohesive Residence',
    subtitle: 'Studio 3D Visualization · Spatial Blueprint vs. Turnkey Living',
    beforeLabel: 'BEFORE · CONCEPT GRID',
    afterLabel: 'AFTER · 3D VISUALIZATION',
    beforeImage: STUDIO_MEDIA.residenceLivingWide,
    afterImage: STUDIO_MEDIA.residenceLivingWide,
    isConceptOverlayStudy: true,
    description:
      'Showcasing how coordinated space planning, custom millwork, feature marble walls, and ambient lighting unite living and dining zones across an entire home.',
    keyChanges: [
      'Unified stone flooring and warm neutral material palette throughout',
      'Backlit brass glass display cabinetry framing the dining-living transition',
      'Layered ceiling cove, track, and architectural spotlighting',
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
    materialNote: 'Veined Marble · Natural Walnut · Oak',
    description:
      'Honest natural stones, warm timber grains, and matte mineral finishes composed so every surface ages with quiet grace.',
    swatchGradient: 'from-[#E8DFD0] via-[#D8CCB8] to-[#BFA98A]',
    accentTone: '#96836D',
  },
  {
    id: 'lighting-ambience',
    number: '02',
    title: 'Lighting & Ambience',
    materialNote: 'Cove Illumination · Ring Pendants · Daylight',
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
    materialNote: 'Fluted Timber · Geometric Trim · Brushed Brass',
    description:
      'Tactile contrast between smooth plaster, ribbed wood fluting, woven upholstery, and understated metallic hardware.',
    swatchGradient: 'from-[#E6DDD0] via-[#C6A875]/60 to-[#96836D]/60',
    accentTone: '#C6A875',
  },
  {
    id: 'architectural-details',
    number: '06',
    title: 'Architectural Details',
    materialNote: 'Wall Moulding · Arched Niches · Brass Inlays',
    description:
      'Precision junctions, glowing arched niches, and clean wall mouldings where craftsmanship reveals itself up close.',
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

export const INSTAGRAM_FRAMES: {
  id: string;
  image: MediaAsset;
  alt: string;
  caption: string;
  position?: string;
}[] = [
  {
    id: 'ig-1',
    image: STUDIO_MEDIA.bedroomMedallionSuite,
    alt: 'Brass medallion and fluted vertical wall bedroom suite',
    caption: 'Fluted Timber & Brass Medallion',
  },
  {
    id: 'ig-2',
    image: STUDIO_MEDIA.residenceLivingTv,
    alt: 'Open-plan living and dining 3D visualization',
    caption: 'Marble Feature Wall & Dining',
  },
  {
    id: 'ig-3',
    image: STUDIO_MEDIA.kitchenSageLshape,
    alt: 'Sage green and oak modular kitchen design',
    caption: 'Sage & Oak Modular Kitchen',
  },
  {
    id: 'ig-4',
    image: STUDIO_MEDIA.bedroomCharcoalArch,
    alt: 'Charcoal and blush circular cove-lit arch bedroom',
    caption: 'Halo Cove-Lit Bedroom Arch',
  },
  {
    id: 'ig-5',
    image: STUDIO_MEDIA.livingWarmBeige,
    alt: 'Warm beige living lounge with chocolate drapery',
    caption: 'Warm Neutrals & Walnut Trim',
  },
  {
    id: 'ig-6',
    image: STUDIO_MEDIA.traditionalMarbleMandir,
    alt: 'Backlit arched marble Mandir pooja unit',
    caption: 'Backlit Marble Pooja Niche',
    position: 'object-center',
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
