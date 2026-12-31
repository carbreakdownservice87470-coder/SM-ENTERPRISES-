import React, { useState, useEffect } from 'react';
import { X, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/scrapData';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillMaterial?: string;
  prefillQuantity?: string;
  prefillLocation?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  prefillMaterial = '',
  prefillQuantity = '',
  prefillLocation = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    scrapType: prefillMaterial || 'Copper Wire Scrap',
    quantity: prefillQuantity || '50 kg',
    location: prefillLocation || 'Begur / Chikka Begur',
    customNotes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefillMaterial) {
      setFormData(prev => ({ ...prev, scrapType: prefillMaterial }));
    }
    if (prefillQuantity) {
      setFormData(prev => ({ ...prev, quantity: prefillQuantity }));
    }
    if (prefillLocation) {
      setFormData(prev => ({ ...prev, location: prefillLocation }));
    }
  }, [prefillMaterial, prefillQuantity, prefillLocation]);

  if (!isOpen) return null;

  const scrapOptions = [
    'Copper Wire Scrap',
    'Old Electrical Cable Scrap',
    'Construction Waste / Rebar',
    'Building Demolition Waste',
    'Iron and Steel Scrap',
    'Aluminium Scrap',
    'Brass Scrap',
    'Metal Scrap (Mixed / SS / Lead)',
    'Industrial / Factory Scrap',
    'Bulk Scrap Material'
  ];

  const bangaloreLocations = [
    'Begur / Chikka Begur',
    'AECS Layout (C Block & Vicinity)',
    'Hosa Road & Singasandra',
    'Electronic City (Phase 1 & 2)',
    'Bommanahalli & Kudlu',
    'BTM Layout (Stage 1 & 2)',
    'HSR Layout (Sectors 1-7)',
    'Koramangala',
    'Sarjapur Road',
    'Bannerghatta Road',
    'Peenya Industrial Area',
    'Other Bengaluru Locality'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    const generatedRef = `SM-BLR-${Math.floor(10000 + Math.random() * 90000)}`;
    setRefId(generatedRef);
    setSubmitted(true);
    setError('');

    try {
      const existing = JSON.parse(localStorage.getItem('sm_scrap_enquiries') || '[]');
      existing.push({
        ...formData,
        referenceId: generatedRef,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('sm_scrap_enquiries', JSON.stringify(existing));
    } catch {
      // Ignore
    }
  };

  const getWhatsAppLink = () => {
    const text = `*New Scrap Pickup Request - SM ENTERPRISES*\n` +
      `*Name:* ${formData.name || 'Customer'}\n` +
      `*Phone:* ${formData.phone || 'Provided'}\n` +
      `*Scrap Material:* ${formData.scrapType}\n` +
      `*Estimated Quantity:* ${formData.quantity}\n` +
      `*Pickup Area:* ${formData.location}\n` +
      `${formData.customNotes ? `*Note:* ${formData.customNotes}\n` : ''}` +
      `Please provide estimated rate quote and confirm earliest pickup time.`;
    return `https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 bg-neutral-950/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150"
    >
      <div
        className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between">
          <div>
            <h3 id="enquiry-modal-title" className="text-base font-bold text-white">
              Schedule Scrap Pickup in Bangalore
            </h3>
            <p className="text-xs text-emerald-400 mt-0.5">
              Accurate digital scales · Instant UPI payout · Free doorstep pickup
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-2.5 bg-red-950/80 border border-red-800 text-red-300 text-xs rounded-lg">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anand Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Scrap Category *
                  </label>
                  <select
                    value={formData.scrapType}
                    onChange={(e) => setFormData({ ...formData, scrapType: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {scrapOptions.map((opt, i) => (
                      <option key={i} value={opt} className="bg-neutral-950 text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1">
                    Approx. Weight / Qty *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 80 kg / 2 tonnes"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Bangalore Pickup Area *
                </label>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  {bangaloreLocations.map((loc, i) => (
                    <option key={i} value={loc} className="bg-neutral-950 text-white">
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  Landmark or Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Near Hosa Road Signal, Ground Floor"
                  value={formData.customNotes}
                  onChange={(e) => setFormData({ ...formData, customNotes: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Pickup Request</span>
                </button>

                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/50 text-emerald-300 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Send via WhatsApp for Instant Response</span>
                </a>
              </div>
            </form>
          ) : (
            <div className="py-6 text-center space-y-3">
              <div className="w-12 h-12 bg-emerald-950/80 border border-emerald-600/50 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-base font-bold text-white">
                Request Confirmed!
              </h4>
              <p className="text-xs text-neutral-300">
                Your enquiry reference is <span className="text-emerald-400 font-mono font-bold">{refId}</span>.
              </p>
              <p className="text-xs text-neutral-400">
                Our Bengaluru pickup supervisor is calling you at <strong className="text-white">{formData.phone}</strong> shortly to confirm doorstep vehicle dispatch.
              </p>

              <div className="pt-3 flex flex-col gap-2">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Connect with Dispatcher on WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="py-2 px-4 bg-neutral-800 text-neutral-300 text-xs font-semibold rounded-lg hover:bg-neutral-750"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
