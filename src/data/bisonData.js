export const BRAND = {
  name: 'Bison Interiors',
  fullTitle: 'BISON — Wood & Aluminium Works',
  tagline: 'Interiors • Carpentry • Design',
  phoneDisplay: '+91 93900 18179',
  phoneRaw: '9390018179',
  whatsappUrl: 'https://wa.me/919390018179',
  email: 'Madhuhoney2603@gmail.com',
  logos: {
    full: '/images/logos/bison-logo-full.jpg',
    badge: '/images/logos/bison-logo-badge.jpg',
    mark: '/images/logos/bison-logo-mark.jpg',
  },
};

export const HERO_METRICS = [
  { label: 'Core Material', value: 'IS:710 BWP Marine Ply' },
  { label: 'Metal Craft', value: 'Anodized Slim Aluminium' },
  { label: 'Hardware Partners', value: 'Blum • Hettich • Häfele' },
  { label: 'Pricing Model', value: 'Direct Workshop Rates' },
];

export const BEFORE_AFTER_PRIMARY = {
  id: 'master-suite',
  title: 'Master Suite & Sliding Wardrobe Transformation',
  subtitle: 'Bare Concrete Shell → Fluted Burmese Teak & Bronze Aluminium Suite',
  location: 'Turnkey Residence Execution',
  duration: '24 Days Workshop + Site Fit',
  beforeImage: '/images/portfolio/wardrobe-before.jpg',
  afterImage: '/images/portfolio/wardrobe-after.jpg',
  beforeLabel: 'BEFORE • Raw Concrete Shell',
  afterLabel: 'AFTER • Bison Master Carpentry',
  hotspots: [
    {
      threshold: 22,
      code: '01',
      title: 'Bronze Aluminium & Fluted Glass',
      detail: 'Floor-to-ceiling soft-close sliding doors with warm sensor strip LEDs.',
    },
    {
      threshold: 52,
      code: '02',
      title: 'Fluted Teak Headboard Panelling',
      detail: 'Hand-calibrated vertical teak slats with concealed floating bedside tables.',
    },
    {
      threshold: 78,
      code: '03',
      title: 'Architectural Ceiling & Cove Integration',
      detail: 'Seamless wooden architrave doorway & warm ambient cove illumination.',
    },
  ],
};

export const BLUEPRINT_TRANSFORMATIONS = [
  {
    id: 'foyer-partition',
    title: 'Foyer & Dining Aluminium-Wood Partition',
    beforeLabel: 'CAD Elevation & Laser Survey',
    afterLabel: 'Matte Black Aluminium + Fluted Glass + Oak',
    image: '/images/portfolio/aluminium-partition.jpg',
    specs: ['18mm Slim Anodized Frame', '10mm Tempered Fluted Glass', 'Solid Oak Louvers'],
    dimensions: '3200mm × 2850mm',
  },
  {
    id: 'walkin-dressing',
    title: 'Walk-In Dressing Studio & Island Unit',
    beforeLabel: '3D Millwork Blueprint Grid',
    afterLabel: 'Walnut Veneer + Illuminated Glass Island',
    image: '/images/portfolio/walkin-closet.jpg',
    specs: ['2700K Recessed Shelf LEDs', 'Velvet-Lined Watch Trays', 'Brushed Bronze Pulls'],
    dimensions: '4100mm × 3400mm',
  },
];

export const SERVICES = [
  {
    id: 'wardrobes',
    number: '01',
    title: 'Sliding & Walk-In Wardrobes',
    category: 'Bespoke Storage',
    description:
      'Floor-to-ceiling wardrobes crafted with BWP marine ply, fluted glass shutters, and ultra-slim anodized aluminium profiles with internal motion lighting.',
    highlights: ['Soft-close German channels', 'Anti-warp aluminium stiffeners', 'Custom island organizers'],
    image: '/images/portfolio/walkin-closet.jpg',
  },
  {
    id: 'aluminium-glass',
    number: '02',
    title: 'Aluminium & Fluted Glass Partitions',
    category: 'Architectural Metalwork',
    description:
      'Precision-mitred matte black, champagne, and bronze aluminium framing paired with acoustic fluted glass and solid timber louvers.',
    highlights: ['Slim 16mm–22mm sightlines', 'Telescopic soft-close tracks', 'Zero visible fasteners'],
    image: '/images/portfolio/aluminium-partition.jpg',
  },
  {
    id: 'wall-ceilings',
    number: '03',
    title: 'Teak Wall Panelling & Slatted Ceilings',
    category: 'Architectural Woodwork',
    description:
      'Warm Burmese teak fluted panels, acoustic timber slat ceilings, concealed flush doors, and recessed linear lighting channels.',
    highlights: ['Kiln-seasoned natural veneers', 'Hidden magnetic access panels', 'PU matte & oil finishes'],
    image: '/images/portfolio/hero-carpentry.jpg',
  },
  {
    id: 'modular-kitchens',
    number: '04',
    title: 'Modular Kitchens & Utility Systems',
    category: 'Precision Kitchens',
    description:
      'Boiling-water-proof carcasses, aluminium profile glass wall cabinets, corner magic pull-outs, and seamless quartz-ready cabinetry.',
    highlights: ['100% BWP IS:710 carcass', 'Blum / Hettich hardware', 'Moisture-sealed edge banding'],
    image: '/images/portfolio/wardrobe-after.jpg',
  },
  {
    id: 'turnkey-carpentry',
    number: '05',
    title: 'Complete Home Turnkey Carpentry',
    category: 'End-to-End Execution',
    description:
      'From bare shell to move-in ready: TV consoles, pooja mandirs, study desks, bed frames, crockery units, and custom doors supervised directly by our masters.',
    highlights: ['Direct workshop pricing', 'Dedicated site supervisor', '45-point quality sign-off'],
    image: '/images/portfolio/craft-workshop.jpg',
  },
  {
    id: 'custom-furniture',
    number: '06',
    title: 'Handcrafted Joinery & Loose Furniture',
    category: 'Workshop Artisanship',
    description:
      'Heirloom-grade solid teak dining tables, floating consoles, and architectural doors cut, planed, and hand-fitted in our own workshop.',
    highlights: ['Mortise & tenon joinery', 'Custom stain matching', 'Lifetime structural support'],
    image: '/images/portfolio/craft-workshop.jpg',
  },
];

export const MATERIAL_SWATCHES = [
  {
    id: 'burmese-teak',
    name: 'Burmese Teak Veneer',
    category: 'Natural Timber',
    swatchGradient: 'linear-gradient(135deg, #8B4C1E 0%, #B86B26 45%, #6A3512 100%)',
    grain: true,
    specs: {
      thickness: '4mm Veneer on 19mm BWP Ply',
      finish: 'Italian Dead-Matt PU Coat',
      bestFor: 'Wall Panelling, Headboards, Pooja Units',
    },
    description: 'Rich golden-amber grain with timeless warmth and natural termite resistance.',
  },
  {
    id: 'smoked-walnut',
    name: 'Smoked American Walnut',
    category: 'Luxury Veneer',
    swatchGradient: 'linear-gradient(135deg, #3D281D 0%, #5B3B2A 50%, #24160F 100%)',
    grain: true,
    specs: {
      thickness: '18mm–25mm Calibrated Core',
      finish: 'Satin Silky Oil-Rubbed',
      bestFor: 'Walk-in Closets, Island Drawers, Executive Studies',
    },
    description: 'Deep espresso undertones that pair effortlessly with warm 2700K linear LEDs.',
  },
  {
    id: 'black-aluminium',
    name: 'Anodized Matte Black Aluminium',
    category: 'Architectural Alloy',
    swatchGradient: 'linear-gradient(135deg, #1E1E20 0%, #343438 48%, #0E0E10 100%)',
    grain: false,
    specs: {
      thickness: '2.0mm Heavy Extruded 6063-T5',
      finish: '20-Micron Sandblasted Anodized',
      bestFor: 'Sliding Partitions, Glass Wardrobe Frames',
    },
    description: 'Ultra-slim architectural framing engineered for effortless silent gliding.',
  },
  {
    id: 'champagne-alu',
    name: 'Brushed Bronze Aluminium',
    category: 'Architectural Alloy',
    swatchGradient: 'linear-gradient(135deg, #6E5945 0%, #A98E72 48%, #473729 100%)',
    grain: false,
    specs: {
      thickness: '1.8mm Slim Profile Section',
      finish: 'Hairline Brushed Champagne',
      bestFor: 'Kitchen Wall Cabinets, Luxury Wardrobes',
    },
    description: 'Warm metallic sheen bridging dark timber cabinetry and fluted bronze glass.',
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'p1',
    title: 'Slatted Teak Ceiling & Living Pavilion',
    category: 'Woodwork',
    image: '/images/portfolio/hero-carpentry.jpg',
    materials: 'Burmese Teak • Matte Black Aluminium • Linear 2700K LED',
    area: '640 sq.ft Living',
    summary: 'Full acoustic slatted timber ceiling with seamless recessed lighting channels and custom fireplace wall cabinetry.',
  },
  {
    id: 'p2',
    title: 'Master Suite Wardrobe & Teak Headboard',
    category: 'Wardrobes',
    image: '/images/portfolio/wardrobe-after.jpg',
    materials: 'Bronze Aluminium • Fluted Glass • BWP Marine Ply',
    area: '380 sq.ft Suite',
    summary: 'Converted from a bare concrete shell in 24 days into a warm timber sanctuary with illuminated glass sliding shutters.',
  },
  {
    id: 'p3',
    title: 'Foyer Fluted Glass & Oak Louver Partition',
    category: 'Aluminium & Glass',
    image: '/images/portfolio/aluminium-partition.jpg',
    materials: 'Anodized Black Aluminium • 10mm Fluted Glass • White Oak',
    area: '95 sq.ft Partition',
    summary: 'Architectural room divider letting daylight flow while maintaining dining privacy with zero visible screws.',
  },
  {
    id: 'p4',
    title: 'Bespoke Walk-In Closet & Watch Island',
    category: 'Wardrobes',
    image: '/images/portfolio/walkin-closet.jpg',
    materials: 'Smoked Walnut • Clear Tempered Glass • Soft-Close Channels',
    area: '210 sq.ft Dressing',
    summary: 'Custom center island with glass-top watch & jewelry organizers and perimeter warm-lit open shelving.',
  },
  {
    id: 'p5',
    title: 'Hand-Chiseled Mortise & Tenon Joinery',
    category: 'Workshop',
    image: '/images/portfolio/craft-workshop.jpg',
    materials: 'Solid Seasoned Teak • Traditional Brass Joinery',
    area: 'Bison Workshop',
    summary: 'Every piece is pre-fitted and hand-finished by master carpenters in our own workshop before reaching your home.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'On-Site Laser Survey',
    duration: 'Day 1',
    description: 'We visit your site personally, take millimeter-accurate laser measurements, and assess plumbing, electrical, and wall plumb.',
  },
  {
    step: '02',
    title: '3D Design & Material Swatches',
    duration: 'Days 2–5',
    description: 'Review physical veneers, BWP marine ply cores, anodized aluminium sections, and Blum/Hettich hardware samples before work begins.',
  },
  {
    step: '03',
    title: 'Direct Workshop Fabrication',
    duration: 'Days 6–16',
    description: 'Precision panel cutting, edge-banding, aluminium mitring, and trial assembly at Bison’s own workshop — zero middleman delays.',
  },
  {
    step: '04',
    title: 'Clean Site Installation',
    duration: 'Days 17–24',
    description: 'Master carpenters assemble modular carcasses, fluted glass partitions, and panelling with floor protection and dust control.',
  },
  {
    step: '05',
    title: 'Lighting & Hardware Calibration',
    duration: 'Days 25–27',
    description: 'Concealed LED profiles, door-sensor switches, soft-close hinge alignment, and final Italian PU coat touch-ups.',
  },
  {
    step: '06',
    title: '45-Point Bison Handover',
    duration: 'Day 28',
    description: 'Exhaustive quality checklist covering alignment gaps, glide smoothness, edge seals, and post-handover warranty support.',
  },
];
