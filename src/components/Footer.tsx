import React from 'react';
import { Recycle, Phone, Mail, MapPin, Clock, ArrowUp, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/scrapData';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  openEnquiryModal: (scrapType?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab, openEnquiryModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const serviceLinks = [
    { label: "Copper Wire Scrap", tab: "copper-wire" },
    { label: "Old Electrical Cables", tab: "copper-wire" },
    { label: "Construction Waste", tab: "construction-waste" },
    { label: "Building Demolition Metal", tab: "construction-waste" },
    { label: "Aluminium Scrap", tab: "metal-scrap" },
    { label: "Brass Scrap", tab: "metal-scrap" },
    { label: "Iron & Steel Scrap", tab: "metal-scrap" },
    { label: "Industrial & Factory Scrap", tab: "industrial-scrap" }
  ];

  const targetKeywords = [
    "Scrap Buyer Near Me",
    "Scrap Buyers in Bangalore",
    "Copper Wire Buyer in Bangalore",
    "Copper Scrap Buyers",
    "Construction Waste Buyer in Bangalore",
    "Metal Scrap Buyer",
    "Iron Scrap Buyer",
    "Building Waste Buyer",
    "Demolition Waste Buyer",
    "Industrial Scrap Buyers",
    "Brass Scrap Bangalore",
    "Factory Plant Dismantling"
  ];

  const targetAreas = [
    "Begur",
    "Chikka Begur",
    "AECS Layout",
    "Hosa Road",
    "Electronic City",
    "Bommanahalli",
    "BTM Layout",
    "HSR Layout",
    "Kudlu",
    "Singasandra",
    "Koramangala",
    "Sarjapur Road"
  ];

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800 pb-16 md:pb-8 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-700/50 flex items-center justify-center text-emerald-400">
                <Recycle className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                SM ENTERPRISES
              </span>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Bengaluru's trusted doorstep scrap buying company. We purchase copper wire, electrical cables, structural steel, demolition metals, and industrial factory scrap with certified digital weighing and instant on-the-spot payment.
            </p>

            <div className="space-y-2 text-xs pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-neutral-300">{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.rawPhone}`} className="text-emerald-400 font-semibold hover:underline">
                  {BUSINESS_INFO.displayPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-neutral-300 hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-neutral-400">{BUSINESS_INFO.operatingHours}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Services Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Scrap Buying Services
            </h4>
            <ul className="space-y-2 text-xs">
              {serviceLinks.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      setCurrentTab(item.tab);
                      scrollToTop();
                    }}
                    className="hover:text-emerald-400 transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Target Localities (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Bengaluru Pickup Hubs
            </h4>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {targetAreas.map((area, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentTab('service-areas');
                    scrollToTop();
                  }}
                  className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 px-2 py-1 rounded border border-neutral-800 hover:border-emerald-600/50 text-[11px] transition-colors"
                >
                  {area}
                </button>
              ))}
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  setCurrentTab('service-areas');
                  scrollToTop();
                }}
                className="text-xs text-emerald-400 font-medium hover:underline inline-flex items-center gap-1"
              >
                <span>View All Bangalore Coverage</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Col 4: Quick Action (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Quick Actions
            </h4>
            <div className="space-y-2">
              <button
                onClick={() => openEnquiryModal()}
                className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors text-center"
              >
                Request Pickup
              </button>
              <a
                href={`tel:${BUSINESS_INFO.rawPhone}`}
                className="w-full py-2 px-3 bg-neutral-900 hover:bg-neutral-850 text-white border border-neutral-700/80 text-xs font-semibold rounded-lg transition-colors block text-center"
              >
                Call Hotline
              </a>
              <button
                onClick={scrollToTop}
                className="w-full py-2 px-3 bg-neutral-900 hover:bg-neutral-850 text-neutral-400 hover:text-white border border-neutral-800 text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Local SEO Keyword Hub (Google Crawl Friendly) */}
        <div className="py-6 border-b border-neutral-800">
          <div className="text-[11px] font-semibold text-neutral-300 uppercase tracking-wider mb-2">
            Target Search Queries & Local Bangalore Keywords:
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] text-neutral-500">
            {targetKeywords.map((kw, i) => (
              <span key={i} className="hover:text-emerald-400 cursor-default">
                {kw} {i < targetKeywords.length - 1 ? '·' : ''}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Legal & Sitemap */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} SM ENTERPRISES. All Rights Reserved. Duo Heights Layout, AECS C Block, Chikka Begur, Bengaluru, Karnataka 560114.
          </div>

          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" target="_blank" className="hover:text-neutral-300 underline">
              XML Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a href="/robots.txt" target="_blank" className="hover:text-neutral-300 underline">
              robots.txt
            </a>
            <span aria-hidden="true">·</span>
            <button onClick={() => setCurrentTab('contact')} className="hover:text-neutral-300">
              Directions & Map
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
