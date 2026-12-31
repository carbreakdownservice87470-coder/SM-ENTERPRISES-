import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles, Filter } from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../data/scrapData';

interface ServicesOverviewProps {
  openEnquiryModal: (scrapType?: string) => void;
  setCurrentTab: (tab: string) => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({ openEnquiryModal, setCurrentTab }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All 12 Services' },
    { id: 'copper', label: 'Copper & Wires' },
    { id: 'construction', label: 'Construction Waste' },
    { id: 'metal', label: 'Metal Scrap' },
    { id: 'industrial', label: 'Industrial & Factory' },
    { id: 'cables', label: 'Cables & Electrical' }
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES_LIST
    : SERVICES_LIST.filter(item => item.category === activeCategory);

  const handleDeepLink = (item: ServiceItem) => {
    if (item.category === 'copper' || item.id === 'copper-wire-scrap') {
      setCurrentTab('copper-wire');
    } else if (item.category === 'construction' || item.id === 'construction-waste' || item.id === 'building-demolition-waste') {
      setCurrentTab('construction-waste');
    } else if (item.category === 'metal' || item.id === 'aluminium-scrap' || item.id === 'brass-scrap' || item.id === 'metal-scrap' || item.id === 'iron-steel-scrap') {
      setCurrentTab('metal-scrap');
    } else if (item.category === 'industrial' || item.id === 'factory-scrap' || item.id === 'bulk-scrap-material') {
      setCurrentTab('industrial-scrap');
    } else {
      openEnquiryModal(item.title);
    }
  };

  return (
    <section className="py-16 bg-neutral-950 border-b border-neutral-800" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Service Scope</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Scrap Buying Services in Bangalore
            </h2>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
              SM ENTERPRISES buys all commercial, civil construction, and industrial scrap metal grades with doorstep collection and instant bank payout.
            </p>
          </div>

          {/* Interactive Filter Tabs (Functional Button Controls Allowed §1.A) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-900 border border-neutral-800 rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-850'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 12 Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="bg-neutral-900/80 border border-neutral-800 hover:border-emerald-700/50 rounded-xl p-6 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-emerald-400">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                  </span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800/50 px-2 py-0.5 rounded">
                    {service.pricingRange}
                  </span>
                </div>

                {/* Service Title (H3) */}
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Accepted items list */}
                <div className="space-y-1.5 mb-5 pt-2 border-t border-neutral-800/80">
                  <div className="text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-2">
                    Accepted Materials:
                  </div>
                  {service.acceptedItems.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                  {service.acceptedItems.length > 4 && (
                    <div className="text-[11px] text-neutral-500 pl-5">
                      +{service.acceptedItems.length - 4} more scrap variants
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => openEnquiryModal(service.title)}
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <span>Sell This Scrap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleDeepLink(service)}
                  className="px-3 py-2 text-xs font-medium text-neutral-400 hover:text-white transition-colors"
                >
                  Learn Details
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
