import React, { useState } from 'react';
import { Phone, MessageSquare, Truck, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/scrapData';

interface FloatingActionsProps {
  openEnquiryModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ openEnquiryModal }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsAppMessage = encodeURIComponent(
    "Hello SM Enterprises, I would like to sell scrap materials in Bangalore. Please share current rates and pickup details."
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button with Tooltip */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40">
        <div className="relative flex items-center">
          
          {showTooltip && (
            <div className="mr-3 bg-neutral-900 border border-neutral-700/80 text-white text-xs py-1.5 px-3 rounded-lg shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-right-3 duration-200">
              <span className="font-medium">Need instant scrap quote in Bangalore?</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTooltip(false);
                }}
                className="text-neutral-400 hover:text-white"
                aria-label="Dismiss chat tooltip"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <a
            href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${whatsAppMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-950/60 hover:scale-105 transition-all focus:outline-none focus:ring-4 focus:ring-emerald-500/30 group"
            aria-label="Chat on WhatsApp with SM Enterprises"
          >
            <MessageSquare className="w-7 h-7 text-white fill-white/20" />
          </a>
        </div>
      </div>

      {/* Mobile Sticky Quick Action Bar (Capped at under 15% viewport height - approx 54px) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-md border-t border-neutral-800 px-3 py-2 flex items-center gap-2">
        <a
          href={`tel:${BUSINESS_INFO.rawPhone}`}
          className="flex-1 py-2 px-2 bg-neutral-900 border border-neutral-700 rounded-lg text-white text-xs font-bold flex items-center justify-center gap-1.5 active:bg-neutral-800"
        >
          <Phone className="w-3.5 h-3.5 text-emerald-400" />
          <span>Call Now</span>
        </a>

        <a
          href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${whatsAppMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 px-2 bg-emerald-950/80 border border-emerald-600/50 text-emerald-300 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 active:bg-emerald-900"
        >
          <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={openEnquiryModal}
          className="flex-1 py-2 px-2 bg-emerald-600 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 active:bg-emerald-500"
        >
          <Truck className="w-3.5 h-3.5" />
          <span>Get Quote</span>
        </button>
      </div>
    </>
  );
};
