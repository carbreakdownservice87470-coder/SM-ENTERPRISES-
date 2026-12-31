import React, { useState } from 'react';
import { Phone, MessageSquare, Menu, X, Recycle, ArrowRight, MapPin, Clock, Mail } from 'lucide-react';
import { BUSINESS_INFO } from '../data/scrapData';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  openEnquiryModal: (scrapType?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, openEnquiryModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Our Services' },
    { id: 'copper-wire', label: 'Copper Wire' },
    { id: 'construction-waste', label: 'Construction Waste' },
    { id: 'metal-scrap', label: 'Metal Scrap' },
    { id: 'industrial-scrap', label: 'Industrial Scrap' },
    { id: 'service-areas', label: 'Service Areas' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-neutral-950 border-b border-neutral-800 shadow-lg">
      
      {/* Corporate Top Utility Header Strip */}
      <div className="hidden md:block bg-neutral-900/90 border-b border-neutral-800/80 text-[11px] text-neutral-300 py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Duo Heights Layout, AECS C Block, Chikka Begur, Bengaluru 560114</span>
            </div>
            <div className="flex items-center gap-1.5 text-neutral-400">
              <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Mon – Sun: 8:00 AM – 8:00 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-emerald-400" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent("Hello SM Enterprises, I would like to get a scrap quote in Bangalore.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp Chat</span>
            </a>
            <a
              href={`tel:${BUSINESS_INFO.rawPhone}`}
              className="flex items-center gap-1 text-white font-bold bg-emerald-950/80 border border-emerald-700/60 px-2 py-0.5 rounded"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span className="tabular-nums">{BUSINESS_INFO.displayPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
        
        {/* Brand Wordmark & Official Identity */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-lg bg-emerald-700/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600/30 group-hover:text-emerald-300 transition-colors shrink-0">
            <Recycle className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-white whitespace-nowrap block leading-tight">
              SM ENTERPRISES
            </span>
            <span className="text-[10px] uppercase font-semibold text-emerald-400 tracking-wider block">
              Scrap Buyers Bangalore
            </span>
          </div>
        </button>

        {/* Primary Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-neutral-300">
          <button
            onClick={() => handleNavClick('home')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'home' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'about' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => handleNavClick('services')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'services' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => handleNavClick('copper-wire')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'copper-wire' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            Copper Wire
          </button>
          <button
            onClick={() => handleNavClick('construction-waste')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'construction-waste' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            Construction Waste
          </button>
          <button
            onClick={() => handleNavClick('metal-scrap')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'metal-scrap' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            Metal Scrap
          </button>
          <button
            onClick={() => handleNavClick('service-areas')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'service-areas' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            Service Areas
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-emerald-400 ${
              currentTab === 'contact' ? 'text-emerald-400 font-bold border-b-2 border-emerald-500 pb-0.5' : 'text-neutral-300'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Primary Action Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${BUSINESS_INFO.rawPhone}`}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-neutral-200 hover:text-white bg-neutral-900 border border-neutral-700/80 rounded-lg hover:border-neutral-600 transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span className="tabular-nums">{BUSINESS_INFO.displayPhone}</span>
          </a>

          <button
            onClick={() => openEnquiryModal()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-sm hover:shadow-emerald-900/30 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-500"
          >
            <span>Request Scrap Pickup</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-lg focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-neutral-900 border-b border-neutral-800 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-neutral-800">
            <a
              href={`tel:${BUSINESS_INFO.rawPhone}`}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-neutral-950 border border-neutral-700 rounded-lg text-xs font-semibold text-white"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Call Hotline</span>
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent("Hello SM Enterprises, I would like to get a quote and schedule a scrap pickup in Bangalore.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-950/80 border border-emerald-600/40 rounded-lg text-xs font-semibold text-emerald-300"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  currentTab === link.id
                    ? 'bg-emerald-900/40 text-emerald-300 font-semibold'
                    : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-400 space-y-1">
            <div>📍 Duo Heights Layout, AECS C Block, Chikka Begur</div>
            <div>⏰ Mon – Sun: 8:00 AM – 8:00 PM</div>
          </div>
        </div>
      )}
    </header>
  );
};
