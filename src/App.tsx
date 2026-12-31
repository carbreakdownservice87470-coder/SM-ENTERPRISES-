import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScrapEstimator } from './components/ScrapEstimator';
import { ServicesOverview } from './components/ServicesOverview';
import { DedicatedBuyerPages } from './components/DedicatedBuyerPages';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingActions } from './components/FloatingActions';
import { ArrowRight, ChevronRight, Sparkles, Building2, Layers, MapPin, Image, Phone } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prefillMaterial, setPrefillMaterial] = useState('');
  const [prefillQuantity, setPrefillQuantity] = useState('');
  const [prefillLocation, setPrefillLocation] = useState('');

  // Handle URL hash changes for deep linking (e.g. #copper-wire, #contact)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        if (['about', 'services', 'copper-wire', 'construction-waste', 'metal-scrap', 'industrial-scrap', 'service-areas', 'gallery', 'contact'].includes(hash)) {
          setCurrentTab(hash);
        }
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const openEnquiryModal = (scrapType?: string, prefillLoc?: string, quantity?: string) => {
    if (scrapType) setPrefillMaterial(scrapType);
    if (prefillLoc) setPrefillLocation(prefillLoc);
    if (quantity) setPrefillQuantity(quantity);
    setIsModalOpen(true);
  };

  const handleCalculatorProceed = (materialName: string, quantityStr: string) => {
    setPrefillMaterial(materialName);
    setPrefillQuantity(quantityStr);
    setIsModalOpen(true);
  };

  const navigateTo = (tab: string) => {
    setCurrentTab(tab);
    window.location.hash = tab;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans">
      
      {/* Top Corporate Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={navigateTo}
        openEnquiryModal={openEnquiryModal}
      />

      {/* Website Pages */}
      <main className="flex-1">
        
        {/* ===================== HOME PAGE ===================== */}
        {currentTab === 'home' && (
          <>
            {/* Hero Section */}
            <HeroSection
              openEnquiryModal={openEnquiryModal}
              setCurrentTab={navigateTo}
            />

            {/* Specialized Buying Divisions Quick Access */}
            <section className="bg-neutral-900 border-b border-neutral-800 py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="text-xs text-neutral-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-semibold text-white">Direct Buying Divisions in Bangalore:</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'copper-wire', title: 'Copper Wire Buyers' },
                      { id: 'construction-waste', title: 'Construction Waste Buyers' },
                      { id: 'metal-scrap', title: 'Metal Scrap Buyers' },
                      { id: 'industrial-scrap', title: 'Industrial Scrap Buyers' },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        onClick={() => navigateTo(btn.id)}
                        className="px-3.5 py-2 bg-neutral-950 hover:bg-emerald-950/70 border border-neutral-800 hover:border-emerald-600/50 rounded-lg text-xs font-semibold text-neutral-300 hover:text-emerald-300 transition-colors flex items-center justify-between gap-2 text-left"
                      >
                        <span className="truncate">{btn.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* About Company Highlight */}
            <AboutSection
              setCurrentTab={navigateTo}
              openEnquiryModal={openEnquiryModal}
            />

            {/* 12 Core Services Overview */}
            <ServicesOverview
              openEnquiryModal={openEnquiryModal}
              setCurrentTab={navigateTo}
            />

            {/* Interactive Scrap Price Calculator */}
            <ScrapEstimator onProceedToEnquiry={handleCalculatorProceed} />

            {/* Bangalore Service Areas */}
            <ServiceAreasSection openEnquiryModal={openEnquiryModal} />

            {/* Materials & Yard Operations Gallery */}
            <GallerySection openEnquiryModal={openEnquiryModal} />

            {/* Contact Section, Google Maps & Doorstep Pickup Form */}
            <ContactSection
              prefilledMaterial={prefillMaterial}
              prefilledLocation={prefillLocation}
            />
          </>
        )}

        {/* ===================== ABOUT US PAGE ===================== */}
        {currentTab === 'about' && (
          <div>
            {/* Page Header */}
            <div className="bg-neutral-900 border-b border-neutral-800 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                  <button onClick={() => navigateTo('home')} className="hover:text-white">Home</button>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                  <span className="text-emerald-400 font-medium">About SM ENTERPRISES</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  About SM ENTERPRISES – Bangalore's Trusted Scrap Buyers
                </h1>
                <p className="text-sm text-neutral-400 mt-2 max-w-3xl">
                  Dedicated to transparent weighing, spot UPI payments, and eco-friendly metal recycling across Bengaluru. Learn more about our Chikka Begur facility and customer guarantees.
                </p>
              </div>
            </div>

            <AboutSection
              setCurrentTab={navigateTo}
              openEnquiryModal={openEnquiryModal}
            />

            <ContactSection />
          </div>
        )}

        {/* ===================== SERVICES PAGE ===================== */}
        {currentTab === 'services' && (
          <div>
            {/* Page Header */}
            <div className="bg-neutral-900 border-b border-neutral-800 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                  <button onClick={() => navigateTo('home')} className="hover:text-white">Home</button>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                  <span className="text-emerald-400 font-medium">Our Services</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Scrap Buying & Recycling Services in Bangalore
                </h1>
                <p className="text-sm text-neutral-400 mt-2 max-w-3xl">
                  From copper wire and electrical cables to construction rebar, metal alloys, and factory plant machinery. Explore our full range of 12 scrap purchasing services.
                </p>
              </div>
            </div>

            <ServicesOverview
              openEnquiryModal={openEnquiryModal}
              setCurrentTab={navigateTo}
            />

            <ScrapEstimator onProceedToEnquiry={handleCalculatorProceed} />

            <ContactSection />
          </div>
        )}

        {/* ===================== DEDICATED BUYER PAGES ===================== */}
        {currentTab === 'copper-wire' && (
          <DedicatedBuyerPages
            pageType="copper-wire"
            openEnquiryModal={openEnquiryModal}
            setCurrentTab={navigateTo}
          />
        )}

        {currentTab === 'construction-waste' && (
          <DedicatedBuyerPages
            pageType="construction-waste"
            openEnquiryModal={openEnquiryModal}
            setCurrentTab={navigateTo}
          />
        )}

        {currentTab === 'metal-scrap' && (
          <DedicatedBuyerPages
            pageType="metal-scrap"
            openEnquiryModal={openEnquiryModal}
            setCurrentTab={navigateTo}
          />
        )}

        {currentTab === 'industrial-scrap' && (
          <DedicatedBuyerPages
            pageType="industrial-scrap"
            openEnquiryModal={openEnquiryModal}
            setCurrentTab={navigateTo}
          />
        )}

        {/* ===================== SERVICE AREAS PAGE ===================== */}
        {currentTab === 'service-areas' && (
          <div>
            <div className="bg-neutral-900 border-b border-neutral-800 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                  <button onClick={() => navigateTo('home')} className="hover:text-white">Home</button>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                  <span className="text-emerald-400 font-medium">Service Areas</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Scrap Pickup Service Areas Across Bengaluru
                </h1>
                <p className="text-sm text-neutral-400 mt-2 max-w-3xl">
                  Immediate 30 to 45-minute doorstep service across Begur, Chikka Begur, AECS Layout, Hosa Road, Electronic City, Bommanahalli, BTM Layout, HSR Layout, Kudlu, and Singasandra.
                </p>
              </div>
            </div>

            <ServiceAreasSection openEnquiryModal={openEnquiryModal} />
            <ContactSection />
          </div>
        )}

        {/* ===================== GALLERY PAGE ===================== */}
        {currentTab === 'gallery' && (
          <div>
            <div className="bg-neutral-900 border-b border-neutral-800 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                  <button onClick={() => navigateTo('home')} className="hover:text-white">Home</button>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                  <span className="text-emerald-400 font-medium">Gallery</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Operations & Scrap Material Photo Gallery
                </h1>
                <p className="text-sm text-neutral-400 mt-2 max-w-3xl">
                  Authentic high-resolution photographs of pure copper windings, construction steel rebar salvage, metal sorting bins, and industrial factory scrap handled at SM ENTERPRISES.
                </p>
              </div>
            </div>

            <GallerySection openEnquiryModal={openEnquiryModal} />
            <ContactSection />
          </div>
        )}

        {/* ===================== CONTACT US PAGE ===================== */}
        {currentTab === 'contact' && (
          <div>
            <div className="bg-neutral-900 border-b border-neutral-800 py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                  <button onClick={() => navigateTo('home')} className="hover:text-white">Home</button>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
                  <span className="text-emerald-400 font-medium">Contact Us</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Contact SM ENTERPRISES – Chikka Begur, Bengaluru
                </h1>
                <p className="text-sm text-neutral-400 mt-2 max-w-3xl">
                  Duo Heights Layout, AECS C Block, Chikka Begur, Bengaluru 560114. Book a doorstep scrap weighing and pickup, get directions on Google Maps, or call us directly.
                </p>
              </div>
            </div>

            <ContactSection
              prefilledMaterial={prefillMaterial}
              prefilledLocation={prefillLocation}
            />
          </div>
        )}

      </main>

      {/* Corporate Website Footer */}
      <Footer
        setCurrentTab={navigateTo}
        openEnquiryModal={openEnquiryModal}
      />

      {/* Floating Action Buttons */}
      <FloatingActions openEnquiryModal={() => openEnquiryModal()} />

      {/* Global Doorstep Pickup Booking Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        prefillMaterial={prefillMaterial}
        prefillQuantity={prefillQuantity}
        prefillLocation={prefillLocation}
      />
    </div>
  );
}
