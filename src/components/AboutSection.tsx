import React from 'react';
import { Scale, Banknote, Truck, ShieldCheck, TrendingUp, Leaf, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, GENUINE_GUARANTEES } from '../data/scrapData';

interface AboutSectionProps {
  setCurrentTab: (tab: string) => void;
  openEnquiryModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ setCurrentTab, openEnquiryModal }) => {
  const guaranteeIcons = [Scale, Banknote, Truck, ShieldCheck, TrendingUp, Leaf];

  return (
    <section className="py-16 bg-neutral-950 border-b border-neutral-800" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Company Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <span>About SM ENTERPRISES</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Bangalore's Reliable Scrap Material Procurement & Recycling Partner
            </h2>

            <div className="space-y-4 text-sm text-neutral-300 leading-relaxed">
              <p>
                Established with a vision for honest, transparent, and eco-friendly scrap recycling in Bengaluru, <strong className="text-white">SM ENTERPRISES</strong> has grown into a premier buyer of copper wire, electrical cables, non-ferrous metals, structural steel, construction demolition waste, and industrial scrap.
              </p>
              <p>
                Operating out of our central facility in <strong className="text-emerald-400">Duo Heights Layout, AECS C Block, Chikka Begur</strong>, we bridge the gap between scrap generators (homeowners, electricians, contractors, construction builders, and industrial plants) and licensed recycling mills.
              </p>
              <p>
                We believe in ethical commerce: every weighment is performed on accurate digital scales in front of you, payments are credited instantly before scrap leaves your gates, and our team provides all the manual labor and transport at zero deduction.
              </p>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <div className="text-white font-bold">Registered Facility Address:</div>
                  <div className="text-neutral-400">{BUSINESS_INFO.address}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-neutral-800 text-xs">
                <span className="text-neutral-400">Operating Hours:</span>
                <span className="text-emerald-400 font-medium">{BUSINESS_INFO.operatingHours}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={openEnquiryModal}
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors"
              >
                Book Doorstep Inspection
              </button>
              <button
                onClick={() => setCurrentTab('contact')}
                className="px-5 py-3 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 border border-neutral-700 font-semibold text-xs sm:text-sm rounded-lg transition-colors"
              >
                View Facility Location & Directions
              </button>
            </div>
          </div>

          {/* Operational Highlight Box */}
          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-neutral-800 pb-3">
              Why Sell Your Scrap to SM ENTERPRISES?
            </h3>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center text-emerald-400 font-bold shrink-0 text-xs">
                  01
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">No Weighing Cheating</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">High-accuracy LED electronic platform scales tested in your presence. No old spring balances or faulty weights.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center text-emerald-400 font-bold shrink-0 text-xs">
                  02
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Spot Digital Payment</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Immediate transfer via Google Pay, PhonePe, UPI, IMPS, or instant cash before the truck rolls out.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center text-emerald-400 font-bold shrink-0 text-xs">
                  03
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Zero Labor or Transport Fees</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">We provide our own laborers to lift heavy scrap, carry items downstairs, and load our vehicle without deducting a single rupee.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center text-emerald-400 font-bold shrink-0 text-xs">
                  04
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Direct Smelting Mill Linkage</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">Because we supply scrap directly in bulk to authorized recycling plants, we pass on top market rates directly to you.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 6 Genuine Guarantees Grid (Anti-Slop: No fake reviews or certifications) */}
        <div>
          <div className="max-w-2xl mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Our Core Service Standards
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              Transparent, repeatable practices that ensure every customer gets fair treatment and top scrap valuation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GENUINE_GUARANTEES.map((item, idx) => {
              const IconComp = guaranteeIcons[idx % guaranteeIcons.length];
              return (
                <div
                  key={idx}
                  className="bg-neutral-900 border border-neutral-800 rounded-xl p-5"
                >
                  <IconComp className="w-6 h-6 text-emerald-400 mb-3" />
                  <h4 className="text-sm font-bold text-white mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
