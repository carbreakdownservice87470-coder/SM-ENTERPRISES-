import React from 'react';
import { Phone, MessageSquare, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Scale, Clock, MapPin, Truck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/scrapData';

interface DedicatedBuyerPageProps {
  pageType: 'copper-wire' | 'construction-waste' | 'metal-scrap' | 'industrial-scrap';
  openEnquiryModal: (scrapType?: string) => void;
  setCurrentTab: (tab: string) => void;
}

export const DedicatedBuyerPages: React.FC<DedicatedBuyerPageProps> = ({
  pageType,
  openEnquiryModal,
  setCurrentTab,
}) => {
  const contentMap = {
    'copper-wire': {
      title: "Copper Wire Buyer in Bangalore",
      h1: "Copper Wire & Electrical Cable Scrap Buyers in Bangalore",
      metaDesc: "Top-paying copper wire scrap buyer in Bangalore. Selling bright shiny copper, insulated wire cables, and motor winding scrap with doorstep pickup.",
      targetKeyword: "Copper Wire Buyer in Bangalore",
      image: "/src/assets/images/copper_wire_scrap_1798717095243.jpg",
      imageAlt: "Heavy spools of stripped bright copper wire and industrial electrical power cables in Bangalore scrap facility",
      badge: "High-Grade Non-Ferrous Scrap",
      intro: "SM ENTERPRISES is one of Bengaluru's most trusted copper scrap buyers. We specialize in buying all classifications of copper wire scrap, heavy power transmission cables, and copper windings directly from electrical contractors, solar EPCs, factory engineers, and panel fabricators.",
      grades: [
        { name: "Millberry Copper (Grade 1)", desc: "Clean, unalloyed, unvarnished bright bare copper wire (>99.9% purity), stripped of all insulation.", yield: "Highest Market Value", priceRef: "₹760 – ₹860 / kg" },
        { name: "Berry Copper (Grade 2)", desc: "Clean copper wire with slight oxidation, unburnt copper hair, or hair-fine copper strands.", yield: "Premium Payout", priceRef: "₹710 – ₹780 / kg" },
        { name: "Insulated Copper Cables", desc: "Heavy single-core and multi-core armoured cables, flexible house wires, and industrial control cables.", yield: "Evaluated by Copper Recovery %", priceRef: "₹280 – ₹580 / kg" },
        { name: "Submersible & Motor Winding", desc: "Burned or obsolete 3-phase induction motor stator coils and submersible pump copper windings.", yield: "Accurate Tare Deduction", priceRef: "₹680 – ₹740 / kg" },
        { name: "Copper Busbars & Strips", desc: "Heavy flat electrical copper bars from decommissioned substation panels and power transformers.", yield: "Heavy Weight Pure Copper", priceRef: "₹740 – ₹820 / kg" }
      ],
      process: [
        { step: "01", title: "Inspection & Core Yield Check", desc: "We measure copper core gauge and insulation percentage transparently using digital calipers." },
        { step: "02", title: "Certified LED Digital Weighing", desc: "Weighing conducted at your doorstep with high-precision electronic platform scales down to 10g." },
        { step: "03", title: "Instant Spot UPI / Cash Payout", desc: "Full payment disbursed on the spot before copper is loaded onto our transport vehicles." }
      ],
      acceptedKeywords: ["Bright Copper Wire Scrap", "Old Electrical Cable Buying", "Armored Copper Cable Buyer", "Motor Winding Copper Scrap", "Transformer Copper Bangalore"]
    },
    'construction-waste': {
      title: "Construction Waste Buyer in Bangalore",
      h1: "Construction & Demolition Metal Scrap Buyers in Bangalore",
      metaDesc: "Reliable construction waste and building demolition scrap buyers in Bangalore. Buying TMT rebar cut-pieces, structural steel, scaffolding, and site iron scrap.",
      targetKeyword: "Construction Waste Buyer in Bangalore",
      image: "/src/assets/images/construction_demolition_waste_1798717096262.jpg",
      imageAlt: "Construction site salvaged steel rebar, structural girders, and building demolition iron scrap in Bangalore",
      badge: "Civil & Site Demolition Clearance",
      intro: "Active construction projects, residential remodels, and commercial building demolitions generate thousands of kilograms of valuable structural steel and scrap metal. SM ENTERPRISES provides rapid site clearance, heavy transport, and spot liquidation for builders, civil contractors, and site engineers across Bangalore.",
      grades: [
        { name: "TMT Steel Rebar & Offcuts", desc: "Surplus cut-ends, bent rebar, and reinforcement steel rod scrap from foundation work.", yield: "High Melting Density", priceRef: "₹36 – ₹48 / kg" },
        { name: "Structural Steel Beams & Girders", desc: "Dismantled I-beams, H-beams, channel sections, MS angles, and structural trusses.", yield: "Heavy Structural Grade", priceRef: "₹34 – ₹46 / kg" },
        { name: "Scaffolding & Shuttering Plates", desc: "Damaged or retired MS shuttering plates, jacks, props, cuplock pipes, and clamps.", yield: "Bulk Site Buyback", priceRef: "₹33 – ₹42 / kg" },
        { name: "Demolition Salvaged Iron", desc: "Excavated pillar cages, foundation rebar meshes, cast iron drainage pipes, and window grills.", yield: "Site Clearance Valuation", priceRef: "₹32 – ₹40 / kg" },
        { name: "Aluminium Glazing & Metal Partition Scrap", desc: "Dismantled facade sections, curtain wall extrusions, and suspended false ceiling metal.", yield: "High Non-Ferrous Value", priceRef: "₹140 – ₹195 / kg" }
      ],
      process: [
        { step: "01", title: "Site Assessment & Estimation", desc: "We visit your construction site or renovation location to gauge tonnage and logistical access." },
        { step: "02", title: "Safe Debris Sorting & Cutting", desc: "Our team supplies gas cutters and rigging labor to safely cut oversized rebar and beams." },
        { step: "03", title: "Certified Weighbridge Transit", desc: "For bulk tonnage, we escort the truck to the nearest certified computerized weighbridge." }
      ],
      acceptedKeywords: ["Building Waste Buyer", "Demolition Waste Buyer", "TMT Rebar Scrap Bangalore", "Shuttering Plate Scrap", "Construction Iron Scrap Near Me"]
    },
    'metal-scrap': {
      title: "Metal Scrap Buyer in Bangalore",
      h1: "Ferrous & Non-Ferrous Metal Scrap Buyers in Bangalore",
      metaDesc: "Leading metal scrap buyers in Bangalore. Buying aluminium, brass, copper, stainless steel (SS 304/316), iron, and lead at peak daily market prices.",
      targetKeyword: "Metal Scrap Buyer",
      image: "/src/assets/images/metal_scrap_assortment_1798717096365.jpg",
      imageAlt: "Organized recycling depot bins containing aluminium sections, brass valves, and steel metal scrap in Bangalore",
      badge: "Complete Metal Recycling Services",
      intro: "SM ENTERPRISES offers complete metal scrap buying services across Bengaluru. We buy both ferrous scrap (iron, cast iron, mild steel) and high-value non-ferrous metals (aluminium, brass, stainless steel, lead, zinc) with zero hassle and transparent grading.",
      grades: [
        { name: "Honey Brass & Yellow Brass", desc: "Plumbing sanitary valves, brass fittings, rods, machine turnings, and decorative brassware.", yield: "Premium Non-Ferrous", priceRef: "₹460 – ₹550 / kg" },
        { name: "Aluminium Extrusions & Castings", desc: "Window frame profiles, industrial aluminium sheets, engine blocks, and wire scrap.", yield: "Zero Dirt Deduction", priceRef: "₹140 – ₹210 / kg" },
        { name: "Stainless Steel (SS 304 & 316)", desc: "Commercial kitchen equipment, food processing scrap, pharma tanks, and architectural steel.", yield: "Nickel Content Verified", priceRef: "₹110 – ₹165 / kg" },
        { name: "Heavy Melting Scrap (HMS 1 / 2)", desc: "Heavy industrial iron, machinery frames, automotive hubs, and fabrication plate cuttings.", yield: "Bulk Industrial Yard Rate", priceRef: "₹34 – ₹45 / kg" },
        { name: "Battery Lead & Zinc Castings", desc: "Industrial UPS battery lead plates, die-casting zinc dross, and solder alloys.", yield: "Eco-compliant Recycling", priceRef: "₹135 – ₹185 / kg" }
      ],
      process: [
        { step: "01", title: "Alloy Classification", desc: "We identify exact metal grades and purity with magnetic tests and portable alloy verification." },
        { step: "02", title: "Digital Platform Weighing", desc: "Zero weight manipulation. Every kilogram is weighed transparently in front of your eyes." },
        { step: "03", title: "Instant Fund Transfer", desc: "Direct payment into your account via Google Pay, PhonePe, NEFT/RTGS, or cash on demand." }
      ],
      acceptedKeywords: ["Metal Scrap Buyer", "Iron Scrap Buyer", "Brass Scrap Buyer Bangalore", "Aluminium Scrap Buyer", "Stainless Steel Scrap Bangalore"]
    },
    'industrial-scrap': {
      title: "Industrial Scrap Buyers in Bangalore",
      h1: "Industrial & Factory Scrap Buyers in Bangalore",
      metaDesc: "Specialized industrial scrap buyers in Bangalore. Plant dismantling, obsolete machinery, heavy transformers, factory turnings, and bulk scrap clearance.",
      targetKeyword: "Industrial Scrap Buyers",
      image: "/src/assets/images/industrial_factory_scrap_1798717096057.jpg",
      imageAlt: "Decommissioned factory machinery, electric motors, and heavy steel piping ready for industrial scrap procurement in Bangalore",
      badge: "Factory & Plant Decommissioning",
      intro: "Manufacturing facilities, IT corridors, data centers, and engineering plants require professional scrap procurement partners with safety protocols, heavy equipment, and GST compliance. SM ENTERPRISES handles factory liquidation, obsolete machinery buybacks, and ongoing scrap contracts.",
      grades: [
        { name: "Obsolete Factory Machinery", desc: "Lathes, CNC machines, injection molding units, mechanical presses, and industrial gearboxes.", yield: "High Weight Salvage Value", priceRef: "Competitive Lot / Tonne Valuation" },
        { name: "Electrical Transformers & Motors", desc: "Oil-cooled and dry-type distribution transformers, high-HP industrial induction motors, and HT switchgears.", yield: "High Copper & Silicon Core", priceRef: "₹75 – ₹650 / kg" },
        { name: "Factory Turnings & Borings", desc: "Mild steel swarf, cast iron shavings, and CNC metal turnings generated during manufacturing.", yield: "Daily/Weekly Pickup Service", priceRef: "₹28 – ₹36 / kg" },
        { name: "Industrial Chiller & DG Sets", desc: "Decommissioned diesel generators, HVAC chillers, cooling towers, and boiler vessels.", yield: "Turnkey Rigging & Removal", priceRef: "Bulk Project Valuation" },
        { name: "Warehouse Racking & Mezzanines", desc: "Heavy pallet storage racks, slotted angles, and industrial mezzanine floor structures.", yield: "Rapid Dismantling Included", priceRef: "₹34 – ₹44 / kg" }
      ],
      process: [
        { step: "01", title: "Technical Survey & Proposal", desc: "Our industrial specialists review machinery condition, electrical isolation, and logistics access." },
        { step: "02", title: "Safe Rigging & Gas Cutting", desc: "Equipped with mobile cranes, hydra units, and safety certified riggers for zero-incident removal." },
        { step: "03", title: "GST Invoicing & Clearance", desc: "Complete paper trail with GST billing, weighbridge slips, and pollution control compliant certificates." }
      ],
      acceptedKeywords: ["Industrial Scrap Buyers", "Factory Scrap Buying", "Plant Dismantling Bangalore", "Transformer Scrap Buyer", "Bulk Scrap Material Buying"]
    }
  };

  const current = contentMap[pageType];

  return (
    <div className="bg-neutral-950 text-neutral-100 min-h-screen">
      
      {/* Breadcrumb Navigation */}
      <div className="bg-neutral-900 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-neutral-400 flex items-center gap-2">
          <button onClick={() => setCurrentTab('home')} className="hover:text-white transition-colors">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
          <button onClick={() => setCurrentTab('services')} className="hover:text-white transition-colors">
            Our Services
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-emerald-400 font-medium">{current.title}</span>
        </div>
      </div>

      {/* Hero Banner for this dedicated page */}
      <section className="relative py-12 lg:py-16 border-b border-neutral-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-800/60 px-3 py-1 rounded-md">
                <span>{current.badge}</span>
                <span aria-hidden="true">·</span>
                <span>Bengaluru Doorstep Service</span>
              </div>

              {/* H1 Heading (Mandatory for SEO) */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {current.h1}
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
                {current.intro}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  onClick={() => openEnquiryModal(current.title)}
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-lg shadow-md transition-all flex items-center gap-2"
                >
                  <span>Sell {current.title.split(' ')[0]} Scrap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${BUSINESS_INFO.rawPhone}`}
                  className="px-5 py-3.5 bg-neutral-900 hover:bg-neutral-850 text-white border border-neutral-700/80 font-semibold text-sm rounded-lg transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Call {BUSINESS_INFO.displayPhone}</span>
                </a>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent(`Hello SM Enterprises, I would like to sell ${current.title} in Bangalore. Please provide current pricing and pickup timeline.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/50 font-semibold text-sm rounded-lg transition-colors flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Quote</span>
                </a>
              </div>

              <div className="flex items-center gap-4 text-xs text-neutral-400 pt-2">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Digital LED Scale</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Immediate UPI Payout</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Zero Loading Charges</span>
                </div>
              </div>
            </div>

            {/* Right Column: High Quality Image */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-xl">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Materials & Grading Specifications (H2 & H3) */}
      <section className="py-14 border-b border-neutral-800 bg-neutral-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Scrap Material Grading & Indicative Rates in Bangalore
            </h2>
            <p className="text-sm text-neutral-400 mt-2">
              We maintain complete grade classification transparency so you receive the genuine worth of your materials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {current.grades.map((grade, index) => (
              <div
                key={index}
                className="bg-neutral-950 border border-neutral-800 rounded-xl p-5 hover:border-emerald-700/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-base font-bold text-white">
                      {grade.name}
                    </h3>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40 shrink-0">
                      {grade.priceRef}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {grade.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs">
                  <span className="text-neutral-500">Classification:</span>
                  <span className="text-neutral-300 font-medium">{grade.yield}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Step-by-Step Selling Process (H2 & H3) */}
      <section className="py-14 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Our 3-Step Doorstep Scrap Buying Process
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              Quick, honest, and effortless. We handle the labor, loading, and transit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {current.process.map((stepItem, index) => (
              <div key={index} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 relative">
                <div className="text-3xl font-black text-emerald-500/30 mb-3 tabular-nums">
                  {stepItem.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {stepItem.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {stepItem.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Bengaluru Local Service Corridors for this Material */}
      <section className="py-12 bg-neutral-900/60 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>Immediate Local Coverage</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Doorstep Pickup Available Across South & Greater Bengaluru
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                AECS Layout · Chikka Begur · Begur · Hosa Road · Electronic City · Bommanahalli · BTM Layout · HSR Layout · Kudlu · Singasandra
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => openEnquiryModal(current.title)}
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors"
              >
                Schedule Same-Day Pickup
              </button>
              <button
                onClick={() => setCurrentTab('service-areas')}
                className="px-4 py-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 font-semibold text-xs sm:text-sm border border-neutral-700 rounded-lg transition-colors"
              >
                View All Areas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Target Keywords Footnote (Google-Friendly) */}
      <section className="py-6 bg-neutral-950 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
          <span className="text-neutral-400 font-medium">Related Services:</span>
          {current.acceptedKeywords.map((kw, i) => (
            <span key={i} className="inline-block bg-neutral-900 text-neutral-400 px-2 py-0.5 rounded border border-neutral-800 text-[11px]">
              {kw}
            </span>
          ))}
        </div>
      </section>

    </div>
  );
};
