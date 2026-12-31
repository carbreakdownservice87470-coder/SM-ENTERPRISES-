import React, { useState } from 'react';
import { MapPin, Clock, Truck, Search, ArrowRight, Shield } from 'lucide-react';
import { SERVICE_AREAS, BUSINESS_INFO } from '../data/scrapData';

interface ServiceAreasSectionProps {
  openEnquiryModal: (scrapType?: string, prefillLocation?: string) => void;
}

export const ServiceAreasSection: React.FC<ServiceAreasSectionProps> = ({ openEnquiryModal }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAreas = SERVICE_AREAS.filter(area =>
    area.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.pincodes.some(pin => pin.includes(searchQuery))
  );

  return (
    <section className="py-16 bg-neutral-900/60 border-b border-neutral-800" id="service-areas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Bangalore Localities & Hubs</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Scrap Pickup Service Areas Across Bangalore
            </h2>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
              SM ENTERPRISES operates a dedicated fleet of pickup trucks based at Chikka Begur, AECS Layout. We provide prompt 30 to 60-minute doorstep dispatch across South Bangalore and scheduled bulk service citywide.
            </p>
          </div>

          {/* Area Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <input
              type="text"
              placeholder="Search your area or pincode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
            />
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Priority Corridors Badge Bar */}
        <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-4 mb-8 flex flex-wrap items-center gap-3 text-xs">
          <span className="text-emerald-400 font-bold flex items-center gap-1.5">
            <Truck className="w-4 h-4" />
            <span>Priority 30-45 Min Zones:</span>
          </span>
          {["Begur", "Chikka Begur", "AECS Layout", "Hosa Road", "Electronic City", "Bommanahalli", "BTM Layout", "HSR Layout", "Kudlu", "Singasandra"].map((hub, idx) => (
            <button
              key={idx}
              onClick={() => openEnquiryModal(undefined, hub)}
              className="bg-neutral-900 hover:bg-emerald-950/80 hover:text-emerald-300 text-neutral-300 px-2.5 py-1 rounded border border-neutral-800 transition-colors"
            >
              {hub}
            </button>
          ))}
        </div>

        {/* Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAreas.map((area, index) => (
            <div
              key={index}
              className="bg-neutral-950 border border-neutral-800 hover:border-emerald-700/50 rounded-xl p-6 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-white">
                    {area.name}
                  </h3>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800/40 px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{area.pickupTime}</span>
                  </span>
                </div>

                <div className="text-xs text-emerald-400/80 font-medium mb-3">
                  {area.zone}
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {area.description}
                </p>

                <div className="flex items-center gap-2 text-[11px] text-neutral-500 pt-2 border-t border-neutral-800/80">
                  <span>Postal Codes:</span>
                  <span className="text-neutral-400 font-mono">
                    {area.pincodes.join(', ')}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-800 flex items-center justify-between">
                <button
                  onClick={() => openEnquiryModal(undefined, area.name)}
                  className="w-full py-2 px-3 bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Book Pickup in {area.name.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {filteredAreas.length === 0 && (
          <div className="text-center py-12 bg-neutral-950 rounded-xl border border-neutral-800">
            <p className="text-neutral-400 text-sm">No areas matched "{searchQuery}".</p>
            <p className="text-xs text-neutral-500 mt-1">We service all localities across Bengaluru! Call us directly for immediate dispatch.</p>
            <button
              onClick={() => openEnquiryModal(undefined, searchQuery)}
              className="mt-4 px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-lg"
            >
              Book Pickup for "{searchQuery}"
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
