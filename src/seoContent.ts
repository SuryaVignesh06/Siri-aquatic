export const brand = 'Siri Aqua';
export const legalName = 'Siri Aquatic Solutions Pvt. Ltd.';
export const phone = '+919866489866';
export const whatsapp = 'https://wa.me/919866489866';
export const cataloguePath = '/catalogues/aquaculture-probiotics.pdf';

export const brochureCounts: Record<string, { count: string; page: number }> = {
  'rego-gut-pro': { count: '12 billion CFU/g', page: 8 },
  'rego-probiotic-ws': { count: '14 billion CFU/g', page: 6 }
};

export const categories = {
  '/equipment': {
    name: 'Aquaculture Equipment',
    title: 'Aquaculture Equipment & Aerators for Shrimp Farming | Siri Aqua',
    heading: 'Aquaculture Equipment for Modern Fish and Shrimp Farming',
    description: 'Compare aquaculture equipment for fish and shrimp farms, including paddle wheel aerators, Roots blower diffused aeration and pond water pumps. Request a quote.',
    lead: 'Compare surface aeration, diffused aeration and water-transfer equipment by the job it needs to do in your pond.',
    sections: [
      ['Paddle wheel aerators', 'Paddle wheels agitate the pond surface and create lateral circulation. Compare the compact Turbo-2, Pro-4, Pro-6 and Max-8 by paddle configuration, supply and placement requirements. Ask for model-specific test conditions when comparing oxygen-transfer figures.'],
      ['Roots blower and diffused aeration', 'A blower supplies air to submerged diffusers. Water depth, diffuser layout, pipe losses and operating pressure all affect the design. Share your pond layout and intended diffuser depth with the team before selecting a blower.'],
      ['Pond water pumps', 'Use centrifugal or submersible equipment for water-transfer and dewatering duties. Compare flow at your total head, including pipe losses. A pump’s maximum flow and maximum head describe different operating points.'],
      ['What to prepare for installation', 'Record pond area and average depth, species and stocking plan, existing equipment, and available power. Request the manual, electrical requirements, placement plan and compatible spares for the quoted model. Have qualified personnel review electrical installation.']
    ],
    faqs: [
      ['Can I choose an aerator by horsepower alone?', 'Send the pond dimensions, layout, stocking plan and electrical supply. Compare the quoted configuration, placement and performance evidence alongside the motor rating.'],
      ['When should I compare surface and diffused aeration?', 'Compare both when pond geometry, water depth or circulation needs make placement important. Include the full system and maintenance requirements when reviewing quotes.']
    ],
    image: '/images/aerator-4paddle-real.webp'
  },
  '/spares': {
    name: 'Aquaculture Spare Parts',
    title: 'Aquaculture Spare Parts & Pond Equipment Components | Siri Aqua',
    heading: 'Aquaculture Spare Parts and Replacement Equipment',
    description: 'Browse aquaculture spare parts and replacement equipment enquiries for pond pumps, automatic fish feeders and aerator drive sets. Ask Siri Aqua to check model compatibility.',
    lead: 'Browse replacement equipment for feeding, water transfer and aerator drives. Share the existing model and part reference so we can check compatibility for your enquiry.',
    sections: [
      ['Aerator and pump spare parts', 'Identify the failed part and record the motor and gearbox nameplates. For aerator spares, include the paddle configuration, shaft or mounting dimensions and photos of the assembly. For pond pump spares, include the full model and, where available, a manual or parts drawing.'],
      ['Feeders, pumps and drive sets', 'The catalogue includes automatic feeding equipment, centrifugal and submersible pumps, and a diesel engine drive set. Use the product page to prepare a quote enquiry. If replacing an assembly, share its mounting, drive and supply details before ordering.'],
      ['Maintenance and compatibility', 'Keep a record of installed models, service intervals and parts replaced. Follow the manufacturer’s maintenance manual and arrange qualified service for power and drive checks. Confirm the part number, revision, dimensions and delivery terms in the quote.']
    ],
    faqs: [
      ['What should I send for a paddle wheel aerator spare parts enquiry?', 'Send the existing model, nameplate, part number if available, and clear photographs. Include the quantity and where the equipment is installed.'],
      ['Can I match a replacement pump by voltage?', 'Check the duty point, installation type, connection sizes, supply and material requirements. Send the existing nameplate and piping details for a model check.']
    ],
    image: '/images/spare-feeder.webp'
  },
  '/probiotics': {
    name: 'Aquaculture Probiotics',
    title: 'Aquaculture Probiotics for Fish & Shrimp Farming | Siri Aqua',
    heading: 'Aquaculture Probiotics and Pond Care Solutions',
    description: 'Explore aquaculture probiotics and pond-care products for shrimp and fish farming. Compare feed, pond water and soil applications and request the current product label.',
    lead: 'Find the DB Bio-Organics range of aquaculture probiotics and related pond-care products. Compare feed-use, pond water and pond-bottom applications before requesting a product.',
    sections: [
      ['Feed, pond water and pond soil applications', 'Start with the label’s intended application. Feed-use products are selected for a different job from water and soil formulations. The range also includes complementary products such as mineral and pond-care formulations, so review the product type before comparing ingredients.'],
      ['Reading composition and CFU', 'CFU stands for colony-forming units. If the label declares a viable count, check the species or strain where listed, the unit such as CFU per gram, and whether the figure applies per organism or to the blend. Ask for the current label or batch specification if the count or its basis is unclear.'],
      ['Preparing a shrimp or fish pond enquiry', 'Share the species, crop stage, intended application, and available pond records. Confirm manufacturer-approved dosage, application basis, storage and expiry from the current label. Product pages display catalogue references so you can identify the formulation to discuss.']
    ],
    faqs: [
      ['Are all pond-care products probiotics?', 'The catalogue includes products with different formulation types. Confirm the ingredients and intended application on the relevant product label.'],
      ['What if the dosage or CFU is unclear?', 'Request the current label and batch specification through the enquiry button. Check the dose unit and application basis before use.']
    ],
    image: '/images/probiotics/p5.jpg'
  }
} as const;

export type CategoryPath = keyof typeof categories;

export const productApplications: Record<string, string> = {
  'paddle-wheel': 'Compare this four-paddle surface aerator when planning water circulation for a fish or shrimp pond. Ask how the quoted motor and paddle assembly match your pond layout.',
  'compact-aerator': 'Consider the twin-paddle Turbo-2 when comparing compact surface aerators for nursery ponds and tanks. Share the available space, water depth and electrical supply.',
  'pro-6-paddle': 'Compare this six-paddle surface configuration for farm ponds that need a larger assembly. Ask for layout, supply and service access requirements for the quoted unit.',
  'max-8-paddle': 'Consider the Max-8 long-arm aerator when comparing circulation along a pond run. Confirm the shaft configuration, drive and access requirements before selecting a model.',
  'submersible-pump': 'Compare the submersible pump for pond dewatering and water exchange. Share lift height, discharge pipe size and required flow so the team can check the duty point.',
  'roots-blower': 'Compare Roots blower equipment for a diffused aeration system. Include diffuser depth, number of outlets, air line lengths and operating pressure needs in your enquiry.',
  'automatic-feeder': 'Compare timed broadcast feeding equipment for shrimp or fish ponds. Confirm the feed pellet size, expected feed load, mounting arrangement and timer requirements.',
  'water-pumps': 'Compare a centrifugal pump for pond filling and water exchange. Request the current pump curve and share suction conditions, pipe size and discharge height.',
  'diesel-engine-set': 'Compare this mechanical drive for a compatible pond aerator when planning backup or off-grid operation. Provide the driven equipment, pulley arrangement and operating requirements.',
  'ebi-gut-fix': 'Review EBI GUT FIX as a feed-use product in the DB Bio-Organics range. Request the label for its composition, intended species, application basis and pack size.',
  'ebi-paratreat': 'Use this page to identify EBI PARATREAT in the catalogue. Request the manufacturer’s current label to confirm the intended application and whether the formulation fits your use case.',
  'rego-immuno': 'Review REGO IMMUNO as a feed supplement in the DB Bio-Organics range. Confirm its composition, feed application and current label directions before deciding on a product.',
  'rego-gut-pro': 'Review REGO GUT PRO as a feed-use microbial formulation. Ask for current viable-count documentation, storage conditions and application directions for the batch offered.',
  'rego-probiotic-ws': 'Compare REGO PROBIOTIC W&S for pond water and soil care. Confirm the current pack, pond application basis and viable-count units before comparing it with other formulations.',
  'mag-o': 'Compare MAG O as a mineral formulation in the pond-care range. Include recent water records and request the current composition and application directions.',
  'tierrapond': 'Compare TIERRAPOND for pond-bottom care enquiries. Share how and when the pond will be prepared and confirm the application basis on the supplier’s current label.',
  'rego-sludge-treat': 'Review REGO SLUDGE TREAT for pond-bottom and organic matter management enquiries. Share the crop stage and request the manufacturer’s current application guidance.',
  'rego-san-t9': 'Identify REGO SAN T9 in the pond-health catalogue and request the current bottle label to establish composition, application and pack details for your enquiry.',
  'ebi-cyst-fix': 'Review EBI CYST FIX as a microbial product for pond preparation and maintenance. Confirm the current label and mix basis for the specific batch offered.',
  'ebi-immuno-fix': 'Identify EBI IMMUNO FIX as a feed supplement in the catalogue. Ask the supplier to confirm the label’s feed quantity or other dosage basis and application schedule.'
};
