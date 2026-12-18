import type { CategoryPath } from './seoContent';

interface Guide {
  slug: string;
  title: string;
  description: string;
  category: CategoryPath;
  sections: ReadonlyArray<readonly [string, string]>;
  products: string[];
  reference?: [string, string];
}

const ciba: [string, string] = [
  'ICAR–CIBA shrimp culture and disease management training manual',
  'https://ciba.res.in/wp-content/uploads/2022/12/Final-Training-Manual-shrimp-culture-and-disease-managment_c.pdf#page=94'
];

const fao: [string, string] = [
  'FAO guide to mechanical pond aeration',
  'https://www.fao.org/fishery/static/FAO_Training/FAO_Training/General/x6709e/x6709e02.htm'
];

export const guides: Guide[] = [
  {
    slug: 'probiotics-in-shrimp-farming',
    title: 'Importance of Probiotics in Shrimp Farming',
    description: 'Learn how shrimp farms evaluate feed-use and pond-use probiotics, choose products by application and record results across a crop.',
    category: '/probiotics',
    sections: [
      ['Start with a farm objective', 'Define the decision before comparing brands. A product chosen for feed use has a different application from a formulation intended for water or sediment. Write down the species, crop stage and the observation that prompted the enquiry. This gives your technical adviser the context needed to judge whether a microbial input is appropriate.'],
      ['Build a comparable farm record', 'Record the date, pond, product name and batch, together with the conditions already being tracked on the farm. When reviewing changes later, note changes to feeding, water exchange, weather and aeration too. Those changes can influence the same observations you hoped to track. Compare records from similar crop stages.'],
      ['Check the label before purchase', 'Ask for the current directions and check the intended species, route of application and storage requirements. Verify whether a count applies to the complete blend or to a listed strain. Keep the product label and batch reference with your farm records so results can be discussed against the actual material supplied.']
    ],
    products: ['rego-gut-pro', 'rego-probiotic-ws'],
    reference: ciba
  },
  {
    slug: 'aquaculture-pond-care',
    title: 'Understanding Aquaculture Pond Care',
    description: 'Build a pond-care checklist for observations, sampling, aeration records and a practical discussion with your aquaculture supplier.',
    category: '/probiotics',
    sections: [
      ['Use a repeatable observation routine', 'Choose sampling and inspection points that represent the pond. Record time and location as well as the reading. Check whether the pond has poorly circulated corners, visible deposits or differences between the inlet and the feeding area. A short log with consistent locations makes a pattern easier to investigate than isolated readings.'],
      ['Keep feed and equipment notes together', 'Record feed delivery alongside observations and the equipment operating at the time. Add recent maintenance, unusual weather and water exchanges. When making an enquiry, share the trend and the changes that preceded it. For multiple ponds, record the pond identifier on each entry.'],
      ['Separate water and pond-bottom questions', 'Use the intended application to decide what to ask a supplier. A pond-bottom product, a water formulation and a feed supplement have different labels and application bases. Share the pond stage and available data. Ask for the relevant label and discuss any persistent issue with your farm adviser.']
    ],
    products: ['tierrapond', 'rego-sludge-treat'],
    reference: ciba
  },
  {
    slug: 'beneficial-microorganisms-in-aquaculture',
    title: 'Role of Beneficial Microorganisms in Aquaculture',
    description: 'Understand how formulation, intended application and viable counts help aquaculture buyers compare microbial products.',
    category: '/probiotics',
    sections: [
      ['Match the evidence to the application', 'Microbial formulations are sold for different purposes, including feed use and management of the pond environment. Evidence for a named organism or application should be read in that context. Ask whether the formulation and route in a cited study match the product and conditions being considered.'],
      ['Read the organism list and the count together', 'Check whether a manufacturer lists the organisms to species or strain level and how the viable count is expressed. A per-gram count and a count for the full pack describe different quantities. Check whether the stated value applies to each organism or the mixture. Keep minerals and other pond-care products in a separate comparison based on their own intended application.'],
      ['Ask about shelf life and handling', 'Request the current pack information and ask whether viable-count information is available for the batch. Review expiry, storage conditions and application instructions using the same pack size and product variant you plan to order. Keep a photograph or copy of the label for follow-up.']
    ],
    products: ['rego-probiotic-ws', 'ebi-cyst-fix'],
    reference: ciba
  },
  {
    slug: 'read-aquaculture-probiotic-labels',
    title: 'How to Read Aquaculture Probiotic Product Labels',
    description: 'Use a label checklist for probiotic ingredients, CFU units, application basis, batch details, storage and expiry.',
    category: '/probiotics',
    sections: [
      ['Identify the product and intended use', 'Start with the exact product name, variant and pack size. Find the intended species and whether the label describes a feed, water or pond-bottom application. For comparison, record the label version or date of the documentation and keep a photo of the batch number.'],
      ['Record the dose with its denominator', 'Write the dose and its complete unit together. A feed application might be expressed per amount of feed while a water application can use an area or volume basis. Confirm the denominator, water depth assumptions where relevant, and the current manufacturer instructions. Ask the supplier to clarify any missing unit before you calculate an amount.'],
      ['Check what the CFU figure actually measures', 'CFU means colony-forming units. Record the unit, which organism or blend the figure applies to, and whether the document states a guaranteed count or a tested batch result. Verify storage and expiry directions on the pack offered. Request current batch documentation if the viable count is a purchasing criterion.']
    ],
    products: ['rego-gut-pro', 'rego-probiotic-ws'],
    reference: ciba
  },
  {
    slug: 'essential-aquaculture-spare-parts',
    title: 'Essential Spare Parts for Aquaculture Equipment',
    description: 'Build a model-specific spare-parts list for aerators, pumps and feeders using manuals, nameplates and a service history.',
    category: '/spares',
    sections: [
      ['Inventory the equipment first', 'List the aerators, pumps and feeders by pond and photograph their nameplates. Record model, serial or revision information and the manuals you have on file. Units with the same power rating can use different shafts, couplings or mountings. Check the parts list against the installed model to establish a repeatable reference.'],
      ['Prioritize by impact and lead time', 'Review which units would interrupt a critical farm activity if they stopped. Discuss commonly replaced items with the equipment supplier and record how long a compatible part usually takes to obtain. Stocking decisions work best when they account for identical units already on the farm and compatible assemblies you can confirm in writing.'],
      ['Create a complete quote request', 'Include the model, part number, dimensions when requested, photos, quantities and site location. For a complete replacement unit, ask whether fittings, hardware or installation components are included. Record the confirmed part number with the order so it can be found during the next service.']
    ],
    products: ['paddle-wheel', 'water-pumps', 'automatic-feeder']
  },
  {
    slug: 'maintain-aquaculture-pond-pumps',
    title: 'How to Maintain Aquaculture Pond Pumps',
    description: 'Use a pond pump maintenance log to track flow, condition, service history and the information a technician needs.',
    category: '/spares',
    sections: [
      ['Create a baseline record', 'Record the pump model, installation location, piping configuration and normal operating conditions after commissioning. Keep the manual and the supplier’s pump curve with the record. A consistent record of discharge behavior, abnormal noise, leakage and time in use is helpful during a service enquiry.'],
      ['Document changes before requesting service', 'Note when a change began and whether water level, piping, valves or intake conditions recently changed. Track which observations occur every run and which occur only under specific conditions. Send a photo of the nameplate and the installation to the technician with the log.'],
      ['Plan service and replacement around the model', 'Use the manufacturer’s checklist and intervals. Arrange qualified service and follow the documented isolation procedure before inspection or repairs. If a replacement is being considered, provide required flow at working head, pipe sizes, mounting and electrical supply. Ask for the appropriate spare assembly in the same enquiry.']
    ],
    products: ['water-pumps', 'submersible-pump']
  },
  {
    slug: 'automatic-feeders-shrimp-fish-farms',
    title: 'Automatic Feeders for Shrimp and Fish Farms',
    description: 'Compare timed pond feeders by pellet size, dispensing behavior, placement, access and operating requirements before requesting a quote.',
    category: '/spares',
    sections: [
      ['Describe your feeding routine', 'Tell the supplier the species, pellet sizes used over the crop, usual feeding points and the desired scheduling controls. Give the approximate feed quantity per pond and the practical interval between refills. Those details put hopper and timer specifications in the context of the farm routine.'],
      ['Review the installation position', 'Check how staff will reach the hopper, whether the feeder can be installed where the broadcast area is clear, and what supply the location supports. Ask for a documented spread pattern or demonstration with your feed type where available. Include a photograph of the proposed location in the enquiry.'],
      ['Set a commissioning and service checklist', 'Ask how the model should be set up and checked with the pellets in use. Record the times and observed dispensing behavior while the farm validates its feeding plan. Keep the model and timer references for later orders and ask about wear parts, cleaning and service access.']
    ],
    products: ['automatic-feeder']
  },
  {
    slug: 'aquaculture-machinery-maintenance-guide',
    title: 'Aquaculture Machinery Maintenance Guide',
    description: 'Organize model records, maintenance intervals and seasonal checks for farm aerators, pumps, feeders and backup drives.',
    category: '/spares',
    sections: [
      ['Make an equipment register people can use', 'Assign each machine a pond or site identifier. Record the exact model and manual revision, who services it and where its approved parts list lives. Add commissioning dates and the last work carried out so that a shift handover captures the machine’s history.'],
      ['Schedule by the manufacturer’s intervals', 'Put the manual’s checks and service schedule into a calendar with clear ownership. Log the observations that affect follow-up, including abnormal noise, vibration, trips or visible damage. Escalate recurring changes to qualified service and follow documented isolation procedures for physical work.'],
      ['Check records before the next crop', 'Look through downtime and repair records while planning the next crop. Confirm which replacement assemblies remain compatible, update the parts register and request turnaround estimates for the critical items. Include backup drives and pumps in the same review so the supported equipment list stays current.']
    ],
    products: ['pro-6-paddle', 'diesel-engine-set', 'water-pumps']
  },
  {
    slug: 'aquaculture-aerators-guide',
    title: 'Complete Guide to Aquaculture Aerators',
    description: 'Compare paddle wheel and diffused aeration for fish and shrimp ponds and prepare a brief for an equipment supplier.',
    category: '/equipment',
    sections: [
      ['Distinguish aeration and circulation needs', 'List where in the pond you have observations and what the farm is trying to improve. Surface paddle wheel equipment agitates surface water and produces directional movement. A diffused system delivers air through submerged outlets. Layout, depth, operation and upkeep matter when you estimate what a configuration can do.'],
      ['Compare complete systems', 'Ask each supplier what the quote includes. Verify the motor supply, floats and mounting for a surface unit. For a diffused system, check the blower, air distribution, diffusers and the depth used for its selection. If the quote refers to oxygen transfer, ask for the test conditions and comparison units.'],
      ['Prepare a brief for the installer', 'Share scaled pond dimensions, average water depth, species, crop stage, existing equipment and available power. Point out access routes and likely placement constraints. Ask for the model documentation, recommended layout and service plan. Have qualified personnel review the electrical and installation requirements.']
    ],
    products: ['paddle-wheel', 'roots-blower', 'max-8-paddle'],
    reference: fao
  },
  {
    slug: 'choose-paddle-wheel-aerator',
    title: 'How to Choose the Right Paddle Wheel Aerator',
    description: 'Compare paddle count, pond layout, motor supply, maintenance and test data when selecting a paddle wheel aerator.',
    category: '/equipment',
    sections: [
      ['Start with pond layout', 'Sketch the pond shape, depths, banks and structures such as feeding platforms or inlets. Mark existing aerators and the direction of surface movement you observe. Those details help a supplier discuss the configuration and likely equipment placement in a way that a pond area figure alone cannot convey.'],
      ['Check the quoted model and test conditions', 'Compare the compact and larger paddle configurations using the actual motor supply and operating details. Request the specification for the exact model and revision. When the supplier lists oxygen-transfer or coverage figures, ask how each was measured and what site assumptions apply.'],
      ['Include installation and maintenance in the decision', 'Compare access to the drive and paddle assembly, space for installation, and the spare parts you may need. Collect written confirmation of the electrical requirements and the included parts. Record the model and serial reference after commissioning for future maintenance enquiries.']
    ],
    products: ['compact-aerator', 'paddle-wheel', 'pro-6-paddle', 'max-8-paddle'],
    reference: fao
  },
  {
    slug: 'paddle-wheel-vs-diffused-aeration',
    title: 'Paddle Wheel vs Diffused Aeration',
    description: 'Compare surface circulation, diffuser depth, site layout, service access and performance evidence for two pond aeration approaches.',
    category: '/equipment',
    sections: [
      ['Compare how the equipment moves water', 'A paddle wheel agitates at the surface and creates directional flow near the assembly. A diffused setup supplies air from a blower to outlets positioned under water. Consider where you want circulation and where the equipment and its service points can be reached.'],
      ['Account for depth and distribution', 'For a diffused quote, send proposed diffuser depths, outlet counts and approximate air line routes. Ask how the blower selection reflects pressure requirements and distribution. For a surface quote, share pond shape and existing equipment position so the supplier can explain the proposed direction and layout.'],
      ['Compare evidence on a common basis', 'Request model-specific performance data and note whether it applies to the complete configured system. Include the electrical supply, the anticipated operating pattern, available service support and a spare-parts plan. Ask for a placement drawing if several pond units or diffuser lines are being considered.']
    ],
    products: ['paddle-wheel', 'roots-blower'],
    reference: fao
  },
  {
    slug: 'essential-shrimp-farming-equipment',
    title: 'Essential Equipment for Shrimp Farming',
    description: 'Create a buying checklist for shrimp farm aeration, water transfer, feeding, backup drives and compatible spare parts.',
    category: '/equipment',
    sections: [
      ['Organize the list around farm jobs', 'Prepare separate briefs for aeration, water transfer and feeding. For each job, record where it happens, the existing setup and what the new equipment needs to do. Group purchases by pond and indicate whether the order is for a new installation or a replacement.'],
      ['Gather the inputs for sizing and installation', 'For aeration, provide area, water depth and the species and stocking plan. For pumps, give the expected flow at working head and describe the piping. For feeders, record pellets, feeding locations and supply. Include site access and photographs so the supplier can review installation and maintenance constraints.'],
      ['Plan continuity of operation', 'Note which jobs are time-sensitive and what backup equipment the farm already has. Confirm compatibility before adding a drive, pump or replacement assembly. Keep a written record of what is included in each quotation and attach manuals and part numbers to the equipment register after purchase.']
    ],
    products: ['paddle-wheel', 'submersible-pump', 'automatic-feeder', 'diesel-engine-set']
  }
];
