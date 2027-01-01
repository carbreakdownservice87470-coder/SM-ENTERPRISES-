/**
 * SM ENTERPRISES - Data and Content Architecture
 * Trusted Scrap Buyers in Bangalore
 */

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'copper' | 'metal' | 'construction' | 'industrial' | 'cables';
  acceptedItems: string[];
  pricingRange: string;
  unit: string;
  minQuantity: string;
  imageKey: string;
  targetKeywords: string[];
}

export interface ServiceArea {
  name: string;
  zone: string;
  pickupTime: string;
  pincodes: string[];
  description: string;
}

export const BUSINESS_INFO = {
  name: "SM ENTERPRISES",
  tagline: "Trusted Scrap Buyers in Bangalore",
  address: "Duo Heights Layout, AECS C Block, Chikka Begur, Bengaluru, Karnataka 560114, India",
  phone: "+91 99000 04408",
  displayPhone: "+91 99000 04408",
  rawPhone: "919900004408",
  email: "Smenterprises050784@gmail.com",
  operatingHours: "Monday – Sunday: 8:00 AM – 8:00 PM (365 Days Open)",
  geoCoordinates: {
    lat: 12.8797,
    lng: 77.6432,
  },
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.349603099081!2d77.64103137599026!3d12.879685987428172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6b4c107293a9%3A0xb3bc8c3ea9174116!2sAECS%20Layout%20C%20Block%2C%20Chikka%20Begur%2C%20Bengaluru%2C%20Karnataka%20560114!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  googleMapsDirectionsUrl: "https://maps.google.com/?q=Duo+Heights+Layout+AECS+C+Block+Chikka+Begur+Bengaluru+Karnataka+560114"
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "copper-wire-scrap",
    slug: "copper-wire-scrap-buying",
    title: "Copper Wire Scrap Buying",
    shortDesc: "Highest market rates for bright stripped copper wires, coils, and unstripped copper scrap in Bangalore.",
    fullDesc: "SM ENTERPRISES is Bangalore's leading copper scrap buyer. We purchase all grades of copper wire scrap directly from electrical contractors, panel manufacturers, renovation contractors, and factories. Whether you have 20 kg or 20 tonnes of bright shiny copper (Millberry), burnt copper, armature winding wire, or insulated electrical wire, we offer certified digital weight assessment and immediate digital payout.",
    category: "copper",
    acceptedItems: [
      "Bright Shiny Copper Wire (Millberry)",
      "Stripped Copper Cables & Wire Coils",
      "Submersible Motor Winding Copper",
      "Transformer Copper Scrap & Strips",
      "Industrial Copper Busbars & Rods",
      "Household Electrical Copper Wire"
    ],
    pricingRange: "₹720 – ₹860",
    unit: "per kg (market variable)",
    minQuantity: "20 kg",
    imageKey: "copper_wire",
    targetKeywords: ["Copper Wire Buyer in Bangalore", "Copper Scrap Buyers", "Bright Copper Scrap Bangalore", "Sell Copper Wire Near Me"]
  },
  {
    id: "old-electrical-cables",
    slug: "old-electrical-cable-buying",
    title: "Old Electrical Cable Buying",
    shortDesc: "Bulk procurement of obsolete LT/HT power cables, armored industrial cables, and networking wires.",
    fullDesc: "We buy all specifications of decommissioned electrical cables from commercial buildings, tech parks, solar installations, and infrastructure projects across Bengaluru. We evaluate recovery yield transparently using industry-standard copper/aluminium recovery formulas so you get the maximum value for unstripped cables.",
    category: "cables",
    acceptedItems: [
      "Armored Power Cables (LT & HT)",
      "Unarmored Flexible Copper Cables",
      "Aluminium XLPE Power Cables",
      "Submersible Flat Cables",
      "Control & Instrumentation Cables",
      "Data Center & Telecom Cables"
    ],
    pricingRange: "₹240 – ₹620",
    unit: "per kg (based on core thickness)",
    minQuantity: "50 kg",
    imageKey: "copper_wire",
    targetKeywords: ["Electrical Cable Scrap Buyer Bangalore", "Armored Cable Scrap", "Old Wire Buyer Near Me"]
  },
  {
    id: "construction-waste",
    slug: "construction-waste-buying",
    title: "Construction Waste Buying",
    shortDesc: "On-site salvage and purchase of steel rebar cut-pieces, scaffolding, shuttering plates, and construction metals.",
    fullDesc: "Keep your Bengaluru construction or renovation project clean and monetize leftover scrap materials. SM ENTERPRISES provides heavy truck pickups, cranes, and certified labor to haul off construction scrap directly from active sites across AECS Layout, Electronic City, Sarjapur, Whitefield, and greater Bengaluru.",
    category: "construction",
    acceptedItems: [
      "TMT Steel Rebar Scrap & Cut Ends",
      "GI & MS Shuttering Plates & Props",
      "Scaffolding Pipes & Clamps",
      "Dismantled Structural Steel Beams",
      "Plumbing Galvanized Iron (GI) Pipes",
      "Metal Door Frames & Window Grills"
    ],
    pricingRange: "₹34 – ₹48",
    unit: "per kg",
    minQuantity: "200 kg / Bulk Truckloads",
    imageKey: "construction_waste",
    targetKeywords: ["Construction Waste Buyer in Bangalore", "Building Waste Buyer", "TMT Scrap Buyer Bangalore"]
  },
  {
    id: "building-demolition-waste",
    slug: "building-demolition-waste-buying",
    title: "Building Demolition Waste Buying",
    shortDesc: "Turnkey demolition metal clearance, heavy structural iron salvage, and site debris buyback.",
    fullDesc: "Undertaking building demolition or retrofitting in Bangalore? We partner with demolition contractors and property developers to purchase and clear all salvageable scrap iron, heavy steel columns, copper wiring conduits, aluminium partitions, and heavy metal components. Prompt site clearance guaranteed.",
    category: "construction",
    acceptedItems: [
      "Heavy I-Beams, Channels & Girders",
      "Excavated Foundation Steel Scrap",
      "Salvaged Truss & Roofing Structures",
      "Demolished Factory Shed Steel",
      "Cast Iron Drainage Pipes",
      "Commercial Building HVAC Metal Ducts"
    ],
    pricingRange: "₹33 – ₹46",
    unit: "per kg",
    minQuantity: "500 kg to 50+ Tonnes",
    imageKey: "construction_waste",
    targetKeywords: ["Demolition Waste Buyer", "Building Scrap Bangalore", "Demolition Scrap Clearance"]
  },
  {
    id: "iron-steel-scrap",
    slug: "iron-and-steel-scrap-buying",
    title: "Iron and Steel Scrap Buying",
    shortDesc: "Buying Mild Steel (MS), Cast Iron (CI), structural steel, and fabrication scrap with on-site weighment.",
    fullDesc: "We provide high rates for all varieties of ferrous scrap from manufacturing workshops, fabricators, and warehouses. From heavy melting scrap (HMS 1 & 2) to sheet metal turnings and plate cuttings, we handle loading and logistics seamlessly.",
    category: "metal",
    acceptedItems: [
      "Heavy Melting Scrap (HMS 1 & HMS 2)",
      "Mild Steel (MS) Turning & Borings",
      "Cast Iron (CI) Machinery Blocks & Pipe",
      "Fabrication Off-cuts & Punching Scrap",
      "MS Angles, Channels, Plates & Joists",
      "Corrugated Iron Sheets & Scrap Drums"
    ],
    pricingRange: "₹32 – ₹45",
    unit: "per kg",
    minQuantity: "100 kg",
    imageKey: "metal_assortment",
    targetKeywords: ["Iron Scrap Buyer", "Steel Scrap Buyer Bangalore", "HMS Scrap Buyer"]
  },
  {
    id: "aluminium-scrap",
    slug: "aluminium-scrap-buying",
    title: "Aluminium Scrap Buying",
    shortDesc: "Top prices for architectural aluminium profiles, sheets, alloys, beverage cans, and casting scrap.",
    fullDesc: "Aluminium is among the most sought-after recyclable non-ferrous metals. We purchase clean architectural window sections, solar mounting extrusions, aluminium casting scrap, wires, and sheets with zero unnecessary dirt deductions.",
    category: "metal",
    acceptedItems: [
      "Aluminium Section Profiles & Extrusions",
      "Clean Aluminium Sheets & Plates",
      "Aluminium Engine Castings & Transmission Cases",
      "Aluminium Overhead Transmission Wire (ACSR)",
      "Aluminium Utensils & Food Industry Scrap",
      "Aluminium Radiator Cores"
    ],
    pricingRange: "₹140 – ₹210",
    unit: "per kg",
    minQuantity: "30 kg",
    imageKey: "metal_assortment",
    targetKeywords: ["Aluminium Scrap Buyer Bangalore", "Aluminium Profile Scrap", "Aluminium Wire Scrap"]
  },
  {
    id: "brass-scrap",
    slug: "brass-scrap-buying",
    title: "Brass Scrap Buying",
    shortDesc: "Purchasing honey brass, yellow brass, plumbing valves, machinery bushings, and musical brass scrap.",
    fullDesc: "Get premium returns on your brass scrap items. We inspect brass alloys with professional metal testing instruments to ensure you are credited fairly for yellow brass, honey brass, red brass, and naval bronze components.",
    category: "metal",
    acceptedItems: [
      "Honey Brass Scrap & Valves",
      "Yellow Brass Turnings & Rod Ends",
      "Plumbing Fixtures, Taps & Sanitary Brass",
      "Machinery Brass Bushings & Bearings",
      "Electrical Terminal Brass Connectors",
      "Pooja Items & Utensil Brass Scrap"
    ],
    pricingRange: "₹460 – ₹550",
    unit: "per kg",
    minQuantity: "20 kg",
    imageKey: "metal_assortment",
    targetKeywords: ["Brass Scrap Buying", "Brass Scrap Buyer Bangalore", "Honey Brass Price Bangalore"]
  },
  {
    id: "metal-scrap",
    slug: "metal-scrap-buying",
    title: "Metal Scrap Buying",
    shortDesc: "Comprehensive purchasing of ferrous & non-ferrous metals: Stainless Steel 304/316, Zinc, Lead & Alloys.",
    fullDesc: "As Bangalore's versatile scrap buyer, SM ENTERPRISES consolidates all your scrap metal streams into a single reliable pickup. We buy SS 304, SS 316, battery lead, zinc, tin, and assorted metal scrap with full rate transparency.",
    category: "metal",
    acceptedItems: [
      "Stainless Steel 304, 316 & 202 Scrap",
      "Lead Acid Battery Plates & Lead Ingots",
      "Zinc Die Casting & Galvanizing Dross",
      "Gunmetal & Bronze Castings",
      "Tin Sheet Scrap & Offcuts",
      "Mixed Non-Ferrous Scrap Lots"
    ],
    pricingRange: "₹90 – ₹420",
    unit: "per kg (alloy dependent)",
    minQuantity: "50 kg",
    imageKey: "metal_assortment",
    targetKeywords: ["Metal Scrap Buyer", "Scrap Buyers in Bangalore", "Stainless Steel Scrap Buyer"]
  },
  {
    id: "industrial-scrap",
    slug: "industrial-scrap-buying",
    title: "Industrial Scrap Buying",
    shortDesc: "Scheduled corporate and manufacturing scrap collection contracts with GST compliance and documentation.",
    fullDesc: "We provide structured industrial scrap management services to manufacturing units, IT parks, data centers, and corporate facilities in Bangalore's industrial corridors (Peenya, Electronic City, Bommasandra, Jigani, Bidadi, Whitefield). We provide formal documentation, GST-compliant invoicing, and strict environmental compliance.",
    category: "industrial",
    acceptedItems: [
      "Decommissioned Industrial Equipment",
      "Electric Motors & Transformers",
      "Obsolete Generators & Compressors",
      "HVAC Chiller Units & Industrial Boilers",
      "Factory Metal Waste & Production Stampings",
      "Industrial Racks & Material Handling Skids"
    ],
    pricingRange: "Bulk Contract Rates",
    unit: "per metric tonne",
    minQuantity: "500 kg+",
    imageKey: "industrial_factory",
    targetKeywords: ["Industrial Scrap Buyers", "Factory Scrap Buyer Bangalore", "Industrial Scrap Management Bangalore"]
  },
  {
    id: "factory-scrap",
    slug: "factory-scrap-buying",
    title: "Factory Scrap Buying",
    shortDesc: "End-to-end plant dismantling, manufacturing line scrap clearance, and warehouse liquidation.",
    fullDesc: "Closing down an older manufacturing plant or upgrading CNC machinery? SM ENTERPRISES handles turnkey factory dismantling. Our certified team brings gas-cutters, mobile hydra cranes, and heavy flatbed trailers to clear old manufacturing machinery quickly and safely.",
    category: "industrial",
    acceptedItems: [
      "Obsolete Lathes, Milling & CNC Machines",
      "Pneumatic & Hydraulic Press Scrap",
      "Conveyor Belts & Overhead Crane Rails",
      "Factory Floor Iron Grating & Walkways",
      "Defunct Electrical Distribution Panels",
      "Factory Metal Drums & Packaging Containers"
    ],
    pricingRange: "Competitive Valuation",
    unit: "per lot / weight",
    minQuantity: "1 Tonne+",
    imageKey: "industrial_factory",
    targetKeywords: ["Factory Scrap Buying", "Plant Dismantling Bangalore", "Factory Machinery Scrap"]
  },
  {
    id: "bulk-scrap-material",
    slug: "bulk-scrap-material-buying",
    title: "Bulk Scrap Material Buying",
    shortDesc: "High-capacity trucks, weighbridge integration, and same-day payment for 5-tonne to 100-tonne lots.",
    fullDesc: "When dealing with large volumes of scrap metal, pricing margins and weighbridge transparency make all the difference. We use government-certified weighbridges located near your Bengaluru location or provide mobile digital platform scales. We clear bulk yards quickly with our own dedicated transport fleet.",
    category: "industrial",
    acceptedItems: [
      "Multi-Tonne Mixed Metal Lots",
      "Infrastructure Project Surplus Scrap",
      "Rail & Metro Project Salvage Scrap",
      "Telecom Tower Dismantling Scrap",
      "Shipment Container & Chassis Scrap",
      "Warehouse Decommissioning Bulk Lots"
    ],
    pricingRange: "Highest Bulk Slab",
    unit: "per tonne",
    minQuantity: "3 Tonnes+",
    imageKey: "hero_scrap",
    targetKeywords: ["Bulk Scrap Material Buying", "Bulk Scrap Buyer Bangalore", "Scrap Buyer Near Me"]
  },
  {
    id: "electrical-scrap",
    slug: "electrical-scrap-buying",
    title: "Electrical Scrap Buying",
    shortDesc: "Purchasing old transformers, electric panels, burned copper motors, switchgear, and UPS battery banks.",
    fullDesc: "We specialize in electrical scrap disposal for electrical contractors, facility managers, and electrical substation upgrades. We safely handle high-capacity oil-cooled transformers, bus-duct systems, capacitor banks, and backup industrial lead batteries.",
    category: "cables",
    acceptedItems: [
      "Distribution & Power Transformers",
      "High Voltage (HV) & Low Voltage (LV) Panels",
      "Burned 3-Phase Induction Motors",
      "UPS System Inverters & Battery Banks",
      "Switchgear, Circuit Breakers & Contactors",
      "Copper Busbar Trunking Systems"
    ],
    pricingRange: "₹80 – ₹780",
    unit: "per kg / component yield",
    minQuantity: "50 kg",
    imageKey: "copper_wire",
    targetKeywords: ["Electrical Scrap Buying", "Transformer Scrap Bangalore", "Old Motor Scrap Buyer"]
  }
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: "Begur & Chikka Begur",
    zone: "Headquarters & South Bangalore",
    pickupTime: "Within 30 – 45 mins",
    pincodes: ["560068", "560114"],
    description: "Our primary facility is situated right in Duo Heights Layout, AECS C Block, Chikka Begur. We provide immediate 30-minute doorstep service across Begur Main Road and surroundings."
  },
  {
    name: "AECS Layout (C Block & Vicinity)",
    zone: "South Bangalore",
    pickupTime: "Within 30 mins",
    pincodes: ["560114"],
    description: "Direct neighborhood pickup with our rapid mini-trucks. Fast response for domestic, commercial, and construction scrap."
  },
  {
    name: "Hosa Road & Singasandra",
    zone: "Hosur Road Corridor",
    pickupTime: "Within 45 mins",
    pincodes: ["560068", "560100"],
    description: "Daily pickup operations along Hosa Road, Central Jail Road, and Singasandra for warehouses, apartments, and fabrication shops."
  },
  {
    name: "Electronic City (Phase 1 & Phase 2)",
    zone: "Tech & Industrial Hub",
    pickupTime: "Within 45 – 60 mins",
    pincodes: ["560100"],
    description: "Preferred scrap vendor for IT tech parks, electronic fabrication units, and industrial manufacturing plants in Electronic City."
  },
  {
    name: "Bommanahalli & Kudlu",
    zone: "South-East Bangalore",
    pickupTime: "Within 45 mins",
    pincodes: ["560068"],
    description: "Active scrap collection for garment factories, automobile garages, and construction rebar salvage along Kudlu Gate."
  },
  {
    name: "BTM Layout (Stage 1 & 2)",
    zone: "South Bangalore",
    pickupTime: "Within 45 – 60 mins",
    pincodes: ["560076"],
    description: "Servicing commercial renovations, restaurants, electrical rewiring projects, and residential societies in BTM Layout."
  },
  {
    name: "HSR Layout (Sectors 1 to 7)",
    zone: "South-East Bangalore",
    pickupTime: "Within 45 – 60 mins",
    pincodes: ["560102"],
    description: "Regular pickups for tech offices, co-working spaces, interior remodelers, and high-value copper cable scrap in HSR Layout."
  },
  {
    name: "Koramangala & Sarjapur Road",
    zone: "Central-East Bangalore",
    pickupTime: "Within 60 mins",
    pincodes: ["560034", "560035"],
    description: "Rapid collection of copper wiring, AC units, structural iron, and renovation scrap across Koramangala and Sarjapur Road developments."
  },
  {
    name: "Bannerghatta Road & Bilekahalli",
    zone: "South Bangalore",
    pickupTime: "Within 60 mins",
    pincodes: ["560076", "560083"],
    description: "Covering residential complexes, hospitals, and commercial properties along Bannerghatta Main Road."
  },
  {
    name: "Peenya Industrial Area & Whitefield",
    zone: "Industrial & Manufacturing Belts",
    pickupTime: "Scheduled Same-Day / Bulk Dispatch",
    pincodes: ["560058", "560066"],
    description: "Bulk industrial scrap contracts, factory decommissioning, CNC turnings, and electrical transformer buybacks."
  }
];

export const GENUINE_GUARANTEES = [
  {
    title: "Accurate Digital Weighing Scales",
    description: "Zero weight manipulation. We use certified digital platform scales inspected in front of you, with clear LED readings down to 10 grams."
  },
  {
    title: "Instant Spot Payment",
    description: "Receive full payment immediately on site via Google Pay, PhonePe, UPI, IMPS bank transfer, or cash before scrap loads onto our vehicle."
  },
  {
    title: "Doorstep Pickup Across Bangalore",
    description: "No need to transport heavy materials. Our fleet of Tata Ace, 407, and heavy trucks arrives directly at your home, site, or factory."
  },
  {
    title: "Free Labor & Hassle-Free Loading",
    description: "Our experienced crew takes care of all cutting, sorting, carrying down stairs, and truck loading at zero additional cost to you."
  },
  {
    title: "Market-Indexed Fair Pricing",
    description: "Transparent daily market rates linked directly to national metal commodity benchmarks. No arbitrary deductions or middleman commissions."
  },
  {
    title: "Eco-Friendly Licensed Recycling",
    description: "All collected metal and construction scrap is channeled responsibly to registered smelting furnaces and recycling mills, preventing landfill accumulation."
  }
];

export const SCRAP_CALCULATOR_RATES = [
  { id: "copper_millberry", name: "Bright Copper Wire (Millberry)", category: "Copper", minRate: 750, maxRate: 860, defaultWeight: 50, unit: "kg" },
  { id: "copper_cables", name: "Insulated Copper Cables / Wires", category: "Copper", minRate: 350, maxRate: 580, defaultWeight: 80, unit: "kg" },
  { id: "brass_honey", name: "Honey Brass / Yellow Brass Scrap", category: "Brass", minRate: 460, maxRate: 550, defaultWeight: 40, unit: "kg" },
  { id: "aluminium_profiles", name: "Aluminium Profiles / Extrusions", category: "Aluminium", minRate: 160, maxRate: 215, defaultWeight: 60, unit: "kg" },
  { id: "steel_rebar", name: "Construction TMT Rebar & Structural Steel", category: "Steel", minRate: 35, maxRate: 48, defaultWeight: 500, unit: "kg" },
  { id: "iron_heavy", name: "Heavy Iron & Machine Scrap (HMS)", category: "Iron", minRate: 34, maxRate: 45, defaultWeight: 300, unit: "kg" },
  { id: "stainless_304", name: "Stainless Steel 304 Scrap", category: "Steel", minRate: 110, maxRate: 145, defaultWeight: 75, unit: "kg" },
  { id: "industrial_bulk", name: "Industrial Plant / Factory Scrap (Bulk)", category: "Industrial", minRate: 36000, maxRate: 46000, defaultWeight: 5, unit: "tonne" }
];

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Sorted Heavy Copper Wire Coils",
    category: "Copper Scrap",
    desc: "Industrial grade pure copper windings and stripped electrical cables staged for recycling.",
    src: "/src/assets/images/copper_wire_scrap_1798717095243.jpg"
  },
  {
    id: "gal-2",
    title: "Construction Steel Rebar & Salvage",
    category: "Construction Waste",
    desc: "Sorted TMT rebar, girders, and structural building demolition steel cleared from Bengaluru site.",
    src: "/src/assets/images/construction_demolition_waste_1798717096262.jpg"
  },
  {
    id: "gal-3",
    title: "Organized Metal Scrap Recycling Bins",
    category: "Metal Scrap",
    desc: "Aluminium extrusions, yellow brass valves, cast iron, and non-ferrous alloys sorted systematically.",
    src: "/src/assets/images/metal_scrap_assortment_1798717096365.jpg"
  },
  {
    id: "gal-4",
    title: "Factory Decommissioning & Machinery Scrap",
    category: "Industrial Scrap",
    desc: "Heavy electric motor scrap, obsolete factory shafts, and industrial iron conduits ready for transit.",
    src: "/src/assets/images/industrial_factory_scrap_1798717096057.jpg"
  },
  {
    id: "gal-5",
    title: "Commercial Scrap Facility & Weighbridge",
    category: "Facility & Operations",
    desc: "Certified weighing station and heavy vehicle scrap dispatch yard handling daily volumes in Bangalore.",
    src: "/src/assets/images/hero_scrap_facility_1798717096439.jpg"
  }
];

export const FAQS = [
  {
    q: "How does SM ENTERPRISES weigh scrap materials?",
    a: "We carry certified electronic platform digital scales for doorstep pickups up to 500 kg, allowing you to clearly verify the weight down to 10 grams in your own presence. For multi-tonne or truckload scrap lots, we accompany you to the nearest computerized government-approved weighbridge."
  },
  {
    q: "How quickly can your pickup truck reach my location in Bangalore?",
    a: "If you are located in Begur, Chikka Begur, AECS Layout, Singasandra, Hosa Road, Electronic City, Bommanahalli, Kudlu, or BTM/HSR Layout, our pickup team typically arrives within 30 to 60 minutes. For other Bengaluru areas, we provide same-day scheduled pickups."
  },
  {
    q: "When and how will I receive payment for my scrap?",
    a: "Payment is made immediately on the spot, prior to our truck leaving your premises. We transfer funds directly to your bank account via Google Pay, PhonePe, UPI, IMPS, or pay in cash as per your preference."
  },
  {
    q: "Do you charge any fee for labor, loading, or transportation?",
    a: "No. All loading, material lifting, manual carrying down stairs, and transportation are 100% free of charge when you sell scrap to SM ENTERPRISES. There are no hidden deductions."
  },
  {
    q: "What types of copper scrap fetch the highest prices?",
    a: "Bright clean unburnt copper wire (Millberry grade) free from insulation and lacquer commands the top market price. However, we also buy insulated copper cables, transformer windings, and mixed electrical wire, adjusting rates transparently based on recovery yield."
  },
  {
    q: "Can you provide GST invoices and documentation for corporate and factory scrap?",
    a: "Yes, we handle corporate, IT park, and industrial factory scrap tenders with complete GST-compliant invoices, scrap clearance permits, and recycling certificates."
  }
];
