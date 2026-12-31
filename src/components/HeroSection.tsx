import React from 'react';
import { Phone, MessageSquare, Scale, Banknote, Truck, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/scrapData';

interface HeroSectionProps {
  openEnquiryModal: (scrapType?: string) => void;
  setCurrentTab: (tab: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ openEnquiryModal, setCurrentTab }) => {
  return (
    <section className="relative overflow-hidden bg-neutral-950 border-b border-neutral-800">
      {/* Background ambient gradient glow */}
      <div className="absolute inset-0 bg-radial from-emerald-950/20 via-neutral-950/80 to-neutral-950 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Value Proposition & Call to Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Location & Industry Sub-marker */}
            <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-950/70 border border-emerald-800/60 px-3 py-1.5 rounded-md">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Chikka Begur, AECS Layout, Bangalore & Surrounding Corridors</span>
            </div>

            {/* Exact Required Homepage Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]" style={{ textWrap: 'balance' }}>
              SM ENTERPRISES – Trusted Scrap Buyers in Bangalore
            </h1>

            {/* Exact Required Subheading */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              Sell Your Scrap Materials at Competitive Prices. We Buy Copper Wires, Metal Scrap, Construction Waste and Industrial Scrap.
            </p>

            {/* Four Trust Badges Strip (Adjacent to Value Claim) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-neutral-900/90 border border-neutral-800 rounded-lg p-3">
                <Scale className="w-5 h-5 text-emerald-400 mb-1.5" />
                <div className="text-xs font-semibold text-white">Digital Scales</div>
                <div className="text-[11px] text-neutral-400">100% Exact Weight</div>
              </div>
              <div className="bg-neutral-900/90 border border-neutral-800 rounded-lg p-3">
                <Banknote className="w-5 h-5 text-emerald-400 mb-1.5" />
                <div className="text-xs font-semibold text-white">Spot Payment</div>
                <div className="text-[11px] text-neutral-400">Instant UPI / Cash</div>
              </div>
              <div className="bg-neutral-900/90 border border-neutral-800 rounded-lg p-3">
                <Truck className="w-5 h-5 text-emerald-400 mb-1.5" />
                <div className="text-xs font-semibold text-white">Doorstep Pickup</div>
                <div className="text-[11px] text-neutral-400">Same-Day Service</div>
              </div>
              <div className="bg-neutral-900/90 border border-neutral-800 rounded-lg p-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-1.5" />
                <div className="text-xs font-semibold text-white">Free Loading</div>
                <div className="text-[11px] text-neutral-400">Zero Labor Charges</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={() => openEnquiryModal()}
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-lg shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/40 transition-all flex items-center gap-2"
              >
                <span>Request Pickup / Get Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${BUSINESS_INFO.rawPhone}`}
                className="px-5 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700/80 font-semibold text-sm rounded-lg transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call {BUSINESS_INFO.displayPhone}</span>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent("Hello SM Enterprises, I would like to get a quote and schedule a scrap pickup in Bangalore.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3.5 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-700/50 font-semibold text-sm rounded-lg transition-colors flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Quick area anchor */}
            <div className="text-xs text-neutral-400 flex items-center gap-2 pt-1">
              <span>Direct dispatch to:</span>
              <span className="text-neutral-300 font-medium">Begur · Chikka Begur · AECS Layout · Electronic City · HSR · Bommanahalli · Singasandra</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
              <img
                src="/src/assets/images/hero_scrap_facility_1798717096439.jpg"
                alt="SM ENTERPRISES certified scrap weighing and recycling yard in Bangalore"
                className="w-full h-[360px] sm:h-[420px] object-cover"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />
              
              {/* Overlay card */}
              <div className="absolute bottom-4 left-4 right-4 bg-neutral-950/90 backdrop-blur-md border border-neutral-800 p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-emerald-400 font-medium">Headquarters Facility</div>
                    <div className="text-sm font-bold text-white">Duo Heights Layout, AECS C Block</div>
                    <div className="text-xs text-neutral-400">Chikka Begur, Bengaluru 560114</div>
                  </div>
                  <button
                    onClick={() => setCurrentTab('contact')}
                    className="px-3 py-1.5 text-xs font-semibold bg-emerald-600/80 hover:bg-emerald-600 text-white rounded-md transition-colors"
                  >
                    View Map
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
