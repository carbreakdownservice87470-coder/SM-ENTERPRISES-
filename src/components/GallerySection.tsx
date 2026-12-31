import React, { useState } from 'react';
import { Image, X, ZoomIn, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/scrapData';

interface GallerySectionProps {
  openEnquiryModal: (scrapType?: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ openEnquiryModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Operations' },
    { id: 'Copper Scrap', label: 'Copper & Wires' },
    { id: 'Construction Waste', label: 'Construction Waste' },
    { id: 'Metal Scrap', label: 'Metal Scrap' },
    { id: 'Industrial Scrap', label: 'Industrial Scrap' }
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section className="py-16 bg-neutral-900/60 border-b border-neutral-800" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
              <Image className="w-3.5 h-3.5" />
              <span>Real Facility & Materials</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Materials Gallery & Bangalore Operations
            </h2>
            <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
              Authentic visual overview of scrap metal grades, copper wire windings, construction rebar salvage, and industrial machinery handled daily at SM ENTERPRISES.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-950 border border-neutral-800 rounded-lg">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === tab.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedPhoto(item)}
              className="group bg-neutral-950 border border-neutral-800 hover:border-emerald-700/60 rounded-xl overflow-hidden cursor-pointer transition-all duration-200"
            >
              <div className="relative h-60 overflow-hidden bg-neutral-900">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="p-2.5 bg-neutral-900/90 text-white rounded-full backdrop-blur-sm border border-neutral-700">
                    <ZoomIn className="w-5 h-5 text-emerald-400" />
                  </span>
                </div>
                <div className="absolute top-3 left-3 bg-neutral-950/80 backdrop-blur-sm border border-neutral-800 px-2.5 py-1 rounded text-[11px] font-medium text-emerald-300">
                  {item.category}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 bg-neutral-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-80 sm:h-96 bg-neutral-950">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 p-2 bg-neutral-900/80 hover:bg-neutral-800 text-white rounded-full border border-neutral-700 transition-colors"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 bg-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-emerald-400 font-semibold uppercase">
                  {selectedPhoto.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs text-neutral-400 mt-1 max-w-lg">
                  {selectedPhoto.desc}
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedPhoto(null);
                  openEnquiryModal(selectedPhoto.category);
                }}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 shrink-0"
              >
                <span>Sell This Scrap Type</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
