import { assetUrl } from './assets';

export interface AeratorItem {
  id: string;
  series: string;
  name: string;
  desc: string;
  image: string;
  alt: string;
  chips: [string, string, string];
  specs: {
    power: string;
    configuration: string;
    floats: string;
    supply: string;
    coverage: string;
    otr: string;
    frame: string;
    warranty: string;
  };
}

export type ProbioticIconKey = 'shield' | 'sparkles' | 'trending' | 'layers' | 'zap' | 'droplets' | 'heart' | 'microbes' | 'fish' | 'activity';

export interface ProbioticHighlight {
  icon: ProbioticIconKey;
  line1: string;
  line2: string;
}

export interface ProbioticItem {
  code: string;
  id: string;
  series: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
  benefits: string[];
  highlights: [ProbioticHighlight, ProbioticHighlight, ProbioticHighlight];
  dosage: string;
  shortDosage: string;
  ingredients: string;
  shortIngredients: string;
  specsLine?: string;
  packageSize: string;
  chips: [string, string, string];
}

export interface SpareEquipmentItem {
  id: string;
  tag: string;
  name: string;
  desc: string;
  image: string;
  alt: string;
  chips: [string, string, string];
  specs: {
    category: string;
    capacity: string;
    build: string;
    compatibility: string;
    power: string;
    warranty: string;
  };
}

export const spareEquipmentProducts: SpareEquipmentItem[] = [
  {
    id: 'automatic-feeder',
    tag: 'AUTOMATIC FEEDING',
    name: 'Automatic Feeder',
    desc: 'Timer-controlled broadcast feeder for consistent, labour-free feeding schedules.',
    image: assetUrl('/images/spare-feeder.webp'),
    alt: 'Stainless steel cylindrical aquaculture automatic broadcast feeder drum',
    chips: ['SS Hopper', 'Digital Timer', 'Even Spread'],
    specs: {
      category: 'Pond Feeding Automation',
      capacity: '80–120 kg Hopper Volume',
      build: 'Weather-Sealed Stainless Steel Drum',
      compatibility: 'Pellet & Crumble Shrimp/Fish Feed',
      power: '230V / Solar Timer Compatible',
      warranty: '12 Months'
    }
  },
  {
    id: 'water-pumps',
    tag: 'WATER PUMPS',
    name: 'Centrifugal Pump',
    desc: 'High-flow pumps for pond filling, water exchange, and harvesting operations.',
    image: assetUrl('/images/pump.webp'),
    alt: 'High-flow electric centrifugal aquaculture water pump',
    chips: ['High Flow', 'Heavy Duty', 'Corrosion Proof'],
    specs: {
      category: 'Water Transfer & Exchange',
      capacity: 'High-Discharge Head & Flow',
      build: 'Heavy Cast Housing & Copper Winding',
      compatibility: 'Brackish & Freshwater Ponds',
      power: '3-Phase 415V / Single-Phase 230V',
      warranty: '24 Months'
    }
  },
  {
 id: 'submersible-pump', tag: 'SUBMERSIBLE PUMP', name: 'Submersible Pump',
 desc: 'Submersible pump for pond dewatering, water exchange and transfer. Also available in our aeration range.',
 image: assetUrl('/images/submersible-pump-real.webp'), alt: 'Stainless steel and cast-iron submersible pond pump',
 chips: ['Submersible', 'Water Exchange', 'Pond Dewatering'],
 specs: {category:'Submersible Dewatering & Transfer Pump',capacity:'Std. Flow 36 m³/h · Max Flow 60 m³/h',build:'SS-304 Motor Body & Cast-Iron Strainer Base',compatibility:'Pond Dewatering & Water Exchange',power:'2.2 kW · 3-Phase / 440V / 50Hz',warranty:'24 Months'}
  },
  {
    id: 'diesel-engine-set',
    tag: 'OFF-GRID DRIVE',
    name: 'Diesel Engine Set',
    desc: 'Diesel-engine operated aerator drive for off-grid and back-up power ponds.',
    image: assetUrl('/images/spare-diesel.webp'),
    alt: 'Compact single-cylinder diesel engine drive set for pond aerators',
    chips: ['Off-Grid Ready', 'High Torque', 'Backup Power'],
    specs: {
      category: 'Mechanical Pond Aerator Drive',
      capacity: '5.0–7.5 HP Continuous Output',
      build: 'Heavy-Duty Frame & Pulley Drive',
      compatibility: 'Long-Arm & Multi-Paddle Aerators',
      power: 'Air-Cooled Diesel Engine',
      warranty: '12 Months'
    }
  }
];

export const aeratorProducts: AeratorItem[] = [
  {
    id: 'paddle-wheel',
    series: 'STANDARD SERIES',
    name: 'Pro-4 Paddle Wheel Aerator',
    desc: 'Four-paddle surface aerator with a weather-sealed blue drive hood for steady 24/7 dissolved oxygen balance.',
    image: assetUrl('/images/aerator-4paddle-real.webp'),
    alt: 'Pro-4 four-paddle wheel aerator with sealed blue drive hood and three virgin HDPE floats',
    chips: ['2.0 HP 3PH', '4 Impellers', '2.4 kg O₂/hr'],
    specs: {
      power: '2.0 HP / 1.5 kW',
      configuration: '4-Paddle Surface Wheel',
      floats: '3 Virgin HDPE Floats',
      supply: '3-Phase / 415V / 50Hz',
      coverage: 'Up to 1.2 Hectares',
      otr: '2.4 kg O₂/hr (SOTR)',
      frame: 'SS-304 Frame & Sealed Drive Hood',
      warranty: '24 Months'
    }
  },
  {
    id: 'compact-aerator',
    series: 'COMPACT SERIES',
    name: 'Turbo-2 Compact Aerator',
    desc: 'Twin-paddle surface aerator engineered for nursery ponds, biofloc tanks, and flexible corner circulation.',
    image: assetUrl('/images/aerator-2paddle-real.webp'),
    alt: 'Suyog Turbo-2 compact aerator with twin blue floats, stainless steel rails, and submersible intake strainer',
    chips: ['1.0 HP 1/3PH', '2 HDPE Floats', '1.6 kg O₂/hr'],
    specs: {
      power: '1.0 HP / 0.75 kW',
      configuration: '2-Paddle Compact Wheel',
      floats: '2 Virgin HDPE Floats',
      supply: '1-Phase 230V / 3-Phase 415V',
      coverage: 'Up to 0.6 Hectares',
      otr: '1.6 kg O₂/hr',
      frame: 'SS-304 Shaft & IP55 Motor',
      warranty: '24 Months'
    }
  },
  {
    id: 'pro-6-paddle',
    series: 'HEAVY DUTY SERIES',
    name: 'Pro-6 Heavy-Duty Aerator',
    desc: 'Six perforated yellow paddle wheels driven by a central vertical gearbox for demanding high-stocking ponds.',
    image: assetUrl('/images/aerator-6paddle-real.webp'),
    alt: 'Pro-6 six-paddle wheel aerator with central gearbox motor and four blue floats',
    chips: ['3.0 HP 3PH', '6 PP Impellers', '3.2 kg O₂/hr'],
    specs: {
      power: '3.0 HP / 2.2 kW',
      configuration: '6-Paddle Central Drive',
      floats: '4 Virgin HDPE Floats',
      supply: '3-Phase / 415V / 50Hz',
      coverage: 'Up to 1.8 Hectares',
      otr: '3.2 kg O₂/hr',
      frame: 'SS-304 Twin Rail & Spline Coupling',
      warranty: '24 Months'
    }
  },
  {
    id: 'max-8-paddle',
    series: 'POWER SAVER SERIES',
    name: 'Max-8 Long-Arm Aerator',
    desc: 'Extended eight-paddle span across five pontoons to sustain uniform currents and lower power draw across large ponds.',
    image: assetUrl('/images/aerator-8paddle-real.webp'),
    alt: 'Max-8 eight-paddle long-arm commercial aerator with five blue floats',
    chips: ['3.0–5.0 HP', '5 HDPE Floats', '4.1 kg O₂/hr'],
    specs: {
      power: '3.0–5.0 HP',
      configuration: '8-Paddle Long-Arm Span',
      floats: '5 Virgin HDPE Floats',
      supply: '3-Phase / 415V / 50Hz',
      coverage: 'Up to 2.5 Hectares',
      otr: '4.1 kg O₂/hr',
      frame: 'Reinforced SS-304 Long Frame',
      warranty: '24 Months'
    }
  },
  {
    id: 'submersible-pump',
    series: 'SUBMERSIBLE SERIES',
    name: 'Submersible Pump',
    desc: 'Heavy-duty stainless steel and cast-iron submersible pump delivering up to 60 m³/h flow and 12 m head for pond dewatering and water exchange.',
    image: assetUrl('/images/submersible-pump-real.webp'),
    alt: 'Suyog Aqua stainless steel and cast-iron 2.2 kW submersible pump',
    chips: ['2.2 kW / 440V', 'Max 60 m³/h', 'Max Head 12 m'],
    specs: {
      power: '2.2 kW (3.0 HP)',
      configuration: 'Submersible Dewatering & Transfer Pump',
      floats: 'SS-304 Motor Body & Cast-Iron Strainer Base',
      supply: '3-Phase / 440V / 50Hz',
      coverage: 'Std. Head 8 m · Max Head 12 m',
      otr: 'Std. Flow 36 m³/h · Max Flow 60 m³/h',
      frame: 'SS-304 Casing & Heavy Cast-Iron Volute',
      warranty: '24 Months'
    }
  },
  {
    id: 'roots-blower',
    series: 'DIFFUSED SERIES',
    name: 'Roots Blower Diffused Aerator',
    desc: 'Complete bottom-aeration package with heavy-duty blower, buffering air cylinder, pressure gauge, main pipe, and diffuser discs.',
    image: assetUrl('/images/aerator-rootblower-real.webp'),
    alt: 'Roots blower diffused aeration system with motor, intake muffler, buffering pipe, and aeration discs',
    chips: ['3.0–7.5 HP', 'Fine Bubble', 'Deep Pond O₂'],
    specs: {
      power: '3.0–7.5 HP Copper Motor',
      configuration: 'Roots Blower + Disc Diffusers',
      floats: 'Base Frame + Aeration Grid',
      supply: '3-Phase / 415V / 50Hz',
      coverage: 'Up to 2.0+ Hectares (Deep Ponds)',
      otr: 'High Bottom-to-Top Micro-Bubbles',
      frame: 'Cast Iron Blower & Protecting Cover',
      warranty: '24 Months'
    }
  }
];

export const probioticProducts: ProbioticItem[] = [
  {
    code: 'P1',
    id: 'ebi-gut-fix',
    series: 'GUT IMMUNITY LIQUID',
    name: 'EBI GUT FIX',
    subtitle: 'Hepatopancreas Protection & Gut Flora Enhancer',
    image: assetUrl('/images/probiotics/p1.png'),
    description:
      'Inhibits pathogens in the hepatopancreas of prawns and strengthens immune modulation through macrophage elicitation and pathogen expulsion from the digestive tract. Maintains balanced gut flora, inhibits Vibrio parahaemolyticus and EMS bacteria, reduces white gut and white feces, and replaces antibiotics to improve FCR and growth rate.',
    benefits: [
      'Maintains healthy hepatopancreas & balanced gut flora',
      'Inhibits Vibrio parahaemolyticus & EMS-associated bacteria',
      'Reduces incidence of white gut & white feces',
      'Improves productivity, FCR, growth rate & water quality'
    ],
    highlights: [
      { icon: 'shield', line1: 'Gut', line2: 'Protection' },
      { icon: 'sparkles', line1: 'Balances', line2: 'Gut Flora' },
      { icon: 'trending', line1: 'Improves', line2: 'FCR' }
    ],
    dosage: '1 ltr or 2 ltr (depends upon bio burden in pond), mix in 100 ltr of water and spray on 1 acre of pond.',
    shortDosage: '1–2 Ltr in 100 Ltr of water (1 acre pond)',
    ingredients:
      'Mix of microorganisms, enzymes & organic acids like Amylase, Pepsin, Amino acid, Cellulase, Pectinase, Lactobacillus spp., Streptomyces spp., Lipase, Xylanase, Cellulose & Hemicellulose.',
    shortIngredients: 'Amylase, Pepsin, Cellulase, Lactobacillus spp. & more',
    packageSize: '1 ltr, 2 ltr, 5 ltr',
    chips: ['Gut Immunity', 'Anti-Vibrio', '1–5 Ltr Pack']
  },
  {
    code: 'P2',
    id: 'ebi-paratreat',
    series: 'EHP CONTROL LIQUID',
    name: 'EBI PARATREAT',
    subtitle: 'EHP Spore Control & Hepatopancreas Repair',
    image: assetUrl('/images/probiotics/p2.png'),
    description:
      'EHP control liquid solution that reduces or kills free spores outside the cell. Formulated with high units of Vitamin B group, probiotics, metabolites, and taurine to support digestive function, help microvilli grow, and repair hepatopancreas tissue from EHP damage.',
    benefits: [
      'Reduces and kills free EHP spores outside the cell',
      'Promotes microvilli regeneration & digestion',
      'Supports hepatopancreas recovery after EHP damage',
      'Antibiotic-free biological defense'
    ],
    highlights: [
      { icon: 'sparkles', line1: 'Reduces', line2: 'EHP Spores' },
      { icon: 'shield', line1: 'Supports', line2: 'Liver Health' },
      { icon: 'layers', line1: 'Repairs', line2: 'Tissue' }
    ],
    dosage:
      'Mix 1–2 ltr (depends upon bio burden) in 100 ltr water sprayed on 1 acre pond. After 24 hrs spray water probiotics. Observe 10–14 days and repeat if symptoms persist.',
    shortDosage: 'Mix 1–2 Ltr in 100 Ltr of water (1 acre pond)',
    ingredients:
      'Bacillus spp., Serum, Saccharomyces, Vitamin C, Pepsin, Lactobacillus species, blend of multiple organic acids & digestive enzymes.',
    shortIngredients: 'Bacillus spp., Vitamin C, Taurine, Probiotics & more',
    specsLine: 'Storage: Cool & dry place, protect from direct sunlight.',
    packageSize: '1 ltr, 2 ltr, 5 ltr',
    chips: ['EHP Control', 'Microvilli Repair', '1–5 Ltr Pack']
  },
  {
    code: 'P3',
    id: 'rego-immuno',
    series: 'FEED IMMUNO SUPPLEMENT',
    name: 'REGO IMMUNO',
    subtitle: 'All-Natural Nutrient, Moulting & Immunity Booster',
    image: assetUrl('/images/probiotics/p3.png'),
    description:
      'Increases shrimp health, survival, and immunity by reducing pathogen exposure through competitive exclusion. Improves Feed Conversion Rates (FCR), nutrient digestion, metabolic function, and shrimp body weight while preventing stress, white muscle, and cramps.',
    benefits: [
      'Free moulting enhancer; reduces white muscles & cramps',
      'Consistent stress-free growth across the pond',
      'Builds strong muscles for active swimming',
      'Boosts disease resistance and survival rate'
    ],
    highlights: [
      { icon: 'heart', line1: 'Improves', line2: 'Shrimp Health' },
      { icon: 'shield', line1: 'Boosts', line2: 'Immunity' },
      { icon: 'zap', line1: 'Reduces', line2: 'Stress' }
    ],
    dosage: '10–20 gms / 1 kg of shrimp feed (to be mixed in aquaculture feed only) or as advised by aquaculture consultant.',
    shortDosage: '10–20 gms per 1 kg shrimp feed',
    ingredients: 'Amino Acids, Multi Vitamins, Protein & Minerals.',
    shortIngredients: 'Amino Acids, Multi Vitamins, Protein & Minerals',
    packageSize: '1 kg, 5 kg, 25 kg',
    chips: ['10–20 g/kg Feed', 'Moulting Support', '1–25 kg Pack']
  },
  {
    code: 'P4',
    id: 'rego-gut-pro',
    series: 'FEED PROBIOTIC POWDER',
    name: 'REGO GUT PRO',
    subtitle: '12 Billion CFU/g Synergistic Feed Probiotic',
    image: assetUrl('/images/probiotics/p4.png'),
    description:
      'Developed specifically for feed application across freshwater, brackish, and saltwater conditions. Contains 12 billion cfu/g synergistic bacteria and enzymes on a soluble carrier to evict pathogens from HPS, inhibit Vibrio sp., reduce white gut and white feces, and improve FCR and growth rate.',
    benefits: [
      '12.0 billion cfu/gm (6B waste-consuming + 6B probiotic)',
      'Inhibits Vibrio parahaemolyticus & EMS pathogens',
      'Reduces white gut & white feces in feed programs',
      'Enables higher grow-out density & shrimp size'
    ],
    highlights: [
      { icon: 'sparkles', line1: '12B CFU/g', line2: 'Probiotic' },
      { icon: 'shield', line1: 'Inhibits', line2: 'Vibrio & EMS' },
      { icon: 'trending', line1: 'Improves', line2: 'Growth & FCR' }
    ],
    dosage: '5–10 gms / 1 kg of shrimp feed for 2 or 3 meals per day with a good binder.',
    shortDosage: '5–10 gms per 1 kg feed (2–3 meals/day)',
    ingredients: 'Lipase, Amylase, Citric Acid & Lactic Bacteria.',
    shortIngredients: 'Lipase, Amylase, Citric Acid & Lactic Bacteria',
    specsLine: 'White ash powder · Neutral pH · Effective pH 5.8–10.5 · Temp 10°–38°C · Shelf life 3 years.',
    packageSize: '1 kg, 5 kg, 25 kg',
    chips: ['12B CFU/gm', '5–10 g/kg Feed', '3 Yr Shelf Life']
  },
  {
    code: 'P5',
    id: 'rego-probiotic-ws',
    series: 'WATER & SOIL PROBIOTIC',
    name: 'REGO PROBIOTIC W&S',
    subtitle: '14 Billion CFU/g Multi-Enzyme Water & Soil Probiotic',
    image: assetUrl('/images/probiotics/p5.png'),
    description:
      'Multi-enzyme pre- and post-probiotic blend (14 billion cfu/g) that neutralizes nitrogenous waste, sulphate, phosphorus, and ammonia nitrogen. Clarifies pond water in 24–48 hours, reduces bottom sludge, and maintains soil parameters for higher grow-out density.',
    benefits: [
      '14.0 billion cfu/gm (7B waste-consuming + 7B probiotic)',
      'Cleans and clarifies water; removes dissolved pollutants',
      'Breaks down organic matter & reduces pond bottom sludge',
      'Enables higher grow-out density & shrimp yield'
    ],
    highlights: [
      { icon: 'sparkles', line1: '14B CFU/g', line2: 'Multi-Enzyme' },
      { icon: 'droplets', line1: 'Clarifies', line2: 'Pond Water' },
      { icon: 'layers', line1: 'Reduces', line2: 'Bottom Sludge' }
    ],
    dosage:
      'Mix 500 gms to 1 kg/hectare with water, jaggery (500 gm) + 3 days old curd, leave 24 hrs, spray evenly on pond and start aerator.',
    shortDosage: '500g–1kg/ha with jaggery & curd (24 hrs)',
    ingredients: 'Lipase, Amylase, Citric Acid & Lactic Bacteria.',
    shortIngredients: 'Lipase, Amylase, Citric Acid & Lactic Bacteria',
    specsLine: 'White ash powder · Neutral pH · Effective pH 5.8–10.5 · Temp 10°–38°C · Shelf life 3 years.',
    packageSize: '1 kg, 5 kg, 25 kg',
    chips: ['14B CFU/gm', 'Water & Soil', '500g–1kg/ha']
  },
  {
    code: 'P6',
    id: 'mag-o',
    series: 'IONIC MAGNESIUM SUPPLEMENT',
    name: 'MAG O',
    subtitle: 'Natural Premium Ionic Mineral & Feed Supplement',
    image: assetUrl('/images/probiotics/p6.png'),
    description:
      'Treats magnesium deficiency in pond water and aquatic animals. Essential for shrimp metabolism, digestive tract cleansing, stool softening, detoxification, and releasing oxygen along the gut. Water-soluble formula requires no gel binder.',
    benefits: [
      'Treats & prevents magnesium deficiency in shrimp & water',
      'Cleanses digestive tract, relieves constipation & detoxifies',
      'Water-soluble — no gel binder required for feed coating',
      'Supports healthy probiotic gut environment'
    ],
    highlights: [
      { icon: 'zap', line1: '36–42%', line2: 'Ionic MgO' },
      { icon: 'droplets', line1: 'No Binder', line2: 'Water Soluble' },
      { icon: 'shield', line1: 'Detoxifies', line2: '& Cleanses Gut' }
    ],
    dosage: 'In Feed: 30 g/kg feed (spray with water & air-dry 30 min) | In Water: 10–15 kg per acre (4 ft water depth).',
    shortDosage: 'Feed: 30 g/kg | Water: 10–15 kg/acre (4 ft)',
    ingredients: 'Magnesium Oxide (MgO) 36–42%, Magnesium (Mg) 18–23%, Silica (SiO₂) 35–40%, Alumina, Calcium, Sodium & Potassium.',
    shortIngredients: 'MgO 36–42%, Mg 18–23%, Silica 35–40% & more',
    packageSize: '1 kg, 5 kg, 25 kg',
    chips: ['36–42% MgO', 'No Binder Needed', '10–15 kg/acre']
  },
  {
    code: 'P7',
    id: 'tierrapond',
    series: '60+ IONIC MINERALS',
    name: 'TIERRAPOND',
    subtitle: 'Ionic Minerals & Trace Elements for Soil & Water',
    image: assetUrl('/images/probiotics/p7.png'),
    description:
      'Natural source of over 60 ionic minerals and trace elements (Al₂[(OH)₂|Si₄O₁₀]·nH₂O) to increase the potential of depleted pond soils and waters. Improves primary phytoplankton and zooplankton production while removing toxins and bad bacteria.',
    benefits: [
      'Over 60 natural minerals & trace elements',
      'Boosts primary phytoplankton & zooplankton production',
      'Maintains stable, healthier algal blooms',
      'Removes toxins, pathogens & bad bacteria'
    ],
    highlights: [
      { icon: 'layers', line1: '60+ Ionic', line2: 'Minerals' },
      { icon: 'sparkles', line1: 'Boosts', line2: 'Plankton' },
      { icon: 'shield', line1: 'Removes', line2: 'Toxins' }
    ],
    dosage: 'Soil treatment: 50–100 kg/ha | Pond water: 20–45 kg/ha in 1 meter water level every 7 to 10 days.',
    shortDosage: 'Soil: 50–100 kg/ha | Water: 20–45 kg/ha',
    ingredients:
      'Hydrated Calcium Alumino-Silicate Hydroxide (Silica 55–60%, MgO 22–24%, Alumina 18–22%, Calcium 80,030 mg/kg, Iron 34,073 mg/kg, Potassium, Manganese, Phosphorus, Copper, Zinc & Sodium).',
    shortIngredients: 'Silica 55–60%, MgO 22–24%, Alumina, Ca, Fe & more',
    packageSize: '1 kg, 5 kg, 25 kg',
    chips: ['60+ Minerals', 'Algal & Plankton', '20–45 kg/ha']
  },
{
  "code": "P8",
  "id": "rego-sludge-treat",
  "series": "SLUDGE & AMMONIA MANAGEMENT",
  "name": "REGO SLUDGE TREAT",
  "subtitle": "Microbial Pond-Bottom Care & Ammonia Nitrogen Management",
  "description": "A microbial pond-care formulation for managing organic sludge and ammonia nitrogen. Beneficial microbes help break down accumulated organic matter and support pond-bottom maintenance throughout the culture cycle.",
  "benefits": [
    "Supports organic matter breakdown",
    "Helps manage pond-bottom sludge",
    "Supports ammonia nitrogen management"
  ],
  "highlights": [
    {
      "icon": "layers",
      "line1": "Pond-Bottom",
      "line2": "Care"
    },
    {
      "icon": "droplets",
      "line1": "Ammonia",
      "line2": "Management"
    },
    {
      "icon": "microbes",
      "line1": "Microbial",
      "line2": "Action"
    }
  ],
  "dosage": "Follow the current product label or supplier guidance for the supplied formulation and pond conditions.",
  "shortDosage": "As directed on the product label",
  "ingredients": "Microbial sludge-management formulation. Refer to the current label for the full composition.",
  "shortIngredients": "Microbial sludge-management formulation",
  "packageSize": "Confirm available pack size with Siri",
  "chips": [
    "Sludge Management",
    "Pond-Bottom Care",
    "Ammonia Nitrogen"
  ],
  "image": assetUrl('/images/probiotics/rego-sludge-treat.png')
},
{
  "code": "P9",
  "id": "rego-san-t9",
  "series": "POND HEALTH & CULTURE MANAGEMENT",
  "name": "REGO SAN T9",
  "subtitle": "Pond Health & Culture Care · 1 Litre",
  "description": "A DB Bio-Organics pond-health formulation for aquaculture culture management. The supplied pack highlights pond health, pathogen management and growth support. Confirm composition and application directions from the current bottle label before use.",
  "benefits": [
    "Supports routine pond-health management",
    "Label highlights pathogen management",
    "Label highlights growth support"
  ],
  "highlights": [
    {
      "icon": "droplets",
      "line1": "Pond",
      "line2": "Health"
    },
    {
      "icon": "shield",
      "line1": "Culture",
      "line2": "Care"
    },
    {
      "icon": "fish",
      "line1": "Growth",
      "line2": "Support"
    }
  ],
  "dosage": "Follow the current REGO SAN T9 label or supplier directions. Application rate is not specified on the supplied front image.",
  "shortDosage": "Follow current bottle label directions",
  "ingredients": "Refer to the current product label for verified composition.",
  "shortIngredients": "See product label for composition",
  "packageSize": "1 litre",
  "chips": [
    "Pond Health",
    "Culture Management",
    "1 Litre"
  ],
  "image": assetUrl('/images/probiotics/rego-san-t9.png')
},
{
  "code": "P10",
  "id": "ebi-cyst-fix",
  "series": "POND PREPARATION & MAINTENANCE",
  "name": "EBI CYST FIX",
  "subtitle": "Multi-Strain Liquid Probiotic for Pond Care",
  "description": "A multi-strain probiotic formulation for aquatic pond preparation and maintenance. The label lists Bacillus, Pseudomonas, Rhodococcus and Saccharomyces species to support microbial balance and a suitable pond environment for fish and prawns.",
  "benefits": [
    "Supports pond preparation and maintenance",
    "Helps maintain microbial balance",
    "For fish and prawn pond-care programmes"
  ],
  "highlights": [
    {
      "icon": "microbes",
      "line1": "Multi-Strain",
      "line2": "Probiotic"
    },
    {
      "icon": "droplets",
      "line1": "Pond",
      "line2": "Preparation"
    },
    {
      "icon": "fish",
      "line1": "Fish & Prawn",
      "line2": "Care"
    }
  ],
  "dosage": "Brochure preparation: EBI CYST FIX liquid — 1 litre; jaggery — 1 kg; fresh, non-chlorinated water — 15 litres; booster powder — 50 g. Confirm preparation time, application method and pond-area rate with the supplier.",
  "shortDosage": "1 L liquid + 1 kg jaggery + 15 L fresh, non-chlorinated water + 50 g booster powder",
  "ingredients": "Bacillus species, Pseudomonas spp., Rhodococcus spp. and Saccharomyces spp., as listed on the supplied label.",
  "shortIngredients": "Bacillus, Pseudomonas, Rhodococcus & yeast",
  "packageSize": "Confirm available pack size with Siri",
  "chips": [
    "Multi-Strain Probiotic",
    "Pond Preparation",
    "Fish & Prawns"
  ],
  "image": assetUrl('/images/probiotics/ebi-cyst-fix.png')
},
{
  "code": "P11",
  "id": "ebi-immuno-fix",
  "series": "SHRIMP HEALTH & FEED SUPPORT",
  "name": "EBI IMMUNO FIX",
  "subtitle": "Feed Supplement for Shrimp Health Management",
  "description": "A DB Bio-Organics feed supplement for shrimp-health management. Supplied for use in white-feces disease management programmes, with a stated dose of 5 kg. Confirm the feed quantity or pond-area basis and application schedule with the supplier before use.",
  "benefits": [
    "Feed supplementation for shrimp culture",
    "For white-feces disease management programmes",
    "Use according to current label and technical guidance"
  ],
  "highlights": [
    {
      "icon": "fish",
      "line1": "Shrimp",
      "line2": "Health"
    },
    {
      "icon": "shield",
      "line1": "White-Feces",
      "line2": "Management"
    },
    {
      "icon": "activity",
      "line1": "Feed",
      "line2": "Support"
    }
  ],
  "dosage": "5 kg stated dose. Confirm the application basis (per feed quantity or pond area), frequency and method with the supplier.",
  "shortDosage": "5 kg · confirm application basis with supplier",
  "ingredients": "Nutrient feed supplement; refer to the current label for the complete ingredient declaration.",
  "shortIngredients": "Nutrient feed supplement · see label",
  "packageSize": "Confirm available pack size with Siri",
  "chips": [
    "Feed Supplement",
    "White-Feces Management",
    "5 kg Stated Dose"
  ],
  "image": assetUrl('/images/probiotics/ebi-immuno-fix.png')
}
];
