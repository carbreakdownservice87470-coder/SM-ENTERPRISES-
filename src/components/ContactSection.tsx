import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2, ArrowRight, ExternalLink, HelpCircle } from 'lucide-react';
import { BUSINESS_INFO, FAQS } from '../data/scrapData';

interface ContactSectionProps {
  prefilledMaterial?: string;
  prefilledLocation?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledMaterial = '',
  prefilledLocation = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    scrapType: prefilledMaterial || 'Copper Wire Scrap',
    quantity: '50 kg',
    location: prefilledLocation || 'Begur / Chikka Begur',
    customAddress: '',
    preferredDate: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number');
      return;
    }

    const ref = `SM-BLR-${Math.floor(10000 + Math.random() * 90000)}`;
    setReferenceId(ref);
    setSubmitted(true);
    setErrorMsg('');

    // Save lead in localStorage for persistence
    try {
      const existing = JSON.parse(localStorage.getItem('sm_scrap_enquiries') || '[]');
      existing.push({
        ...formData,
        referenceId: ref,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('sm_scrap_enquiries', JSON.stringify(existing));
    } catch {
      // Ignore local storage error
    }
  };

  const generateWhatsAppUrl = () => {
    const text = `*New Scrap Pickup Enquiry - SM ENTERPRISES*\n` +
      `*Name:* ${formData.name || 'Customer'}\n` +
      `*Phone:* ${formData.phone || 'Not provided'}\n` +
      `*Scrap Material:* ${formData.scrapType}\n` +
      `*Estimated Quantity:* ${formData.quantity}\n` +
      `*Pickup Location:* ${formData.location} ${formData.customAddress ? `(${formData.customAddress})` : ''}\n` +
      `*Preferred Date:* ${formData.preferredDate || 'Earliest available'}\n` +
      `${formData.notes ? `*Notes:* ${formData.notes}\n` : ''}` +
      `Please provide estimated rate quote and confirm vehicle dispatch time.`;
    return `https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="py-16 bg-neutral-950 border-b border-neutral-800" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <Phone className="w-3.5 h-3.5" />
            <span>Schedule Doorstep Pickup</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact SM ENTERPRISES Bangalore
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Submit your scrap pickup request online or reach out directly by phone or WhatsApp for instant rate quotation and same-day vehicle dispatch.
          </p>
        </div>

        {/* Two-Column Grid: Form on Left, Contact Details & Map on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Customer Enquiry Form */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            
            {!submitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    Book Scrap Pickup / Request Rate Quote
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Fill out the material details below. Our Bengaluru pickup team will contact you within 15 minutes.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-950/80 border border-red-800 text-red-300 text-xs rounded-lg">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar / Site Engineer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      10-Digit Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9845012345"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 font-mono focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Material Type */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Scrap Material Category *
                    </label>
                    <select
                      value={formData.scrapType}
                      onChange={(e) => setFormData({ ...formData, scrapType: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                    >
                      {scrapOptions.map((opt, i) => (
                        <option key={i} value={opt} className="bg-neutral-950 text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Estimated Weight / Quantity *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 50 kg / 2 tonnes / 1 truckload"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Bengaluru Area */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Pickup Area in Bangalore *
                    </label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                    >
                      {bangaloreLocations.map((loc, i) => (
                        <option key={i} value={loc} className="bg-neutral-950 text-white">
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Preferred Pickup Date / Time
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Today 4 PM / Tomorrow Morning"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Specific address / landmark */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Street Address / Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Near AECS C Block Park, Chikka Begur Road"
                    value={formData.customAddress}
                    onChange={(e) => setFormData({ ...formData, customAddress: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Additional Details / Photos Available? (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Copper cables are bundled in ground floor; need mini truck."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-700/80 rounded-lg px-3.5 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Submit Actions */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Pickup Request</span>
                  </button>

                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/50 text-xs sm:text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>Direct WhatsApp Inquiry</span>
                  </a>
                </div>

                <div className="text-[11px] text-neutral-500 text-center pt-1">
                  100% Free Doorstep Weighing · Instant Spot Payment via UPI/Cash · Zero Labor Charges
                </div>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 bg-emerald-950/80 border border-emerald-600/50 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Pickup Request Received!
                </h3>
                <p className="text-xs text-neutral-300 max-w-md mx-auto">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Your enquiry reference ID is <span className="text-emerald-400 font-mono font-bold">{referenceId}</span>.
                </p>
                <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-neutral-400 max-w-md mx-auto text-left space-y-1.5">
                  <div><strong>Material:</strong> {formData.scrapType} ({formData.quantity})</div>
                  <div><strong>Pickup Area:</strong> {formData.location}</div>
                  <div><strong>Contact Phone:</strong> {formData.phone}</div>
                  <div className="text-emerald-400 font-medium pt-1">
                    ✓ Our team is calling you within 15 minutes to confirm timing.
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat With Dispatcher on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        scrapType: 'Copper Wire Scrap',
                        quantity: '50 kg',
                        location: 'Begur / Chikka Begur',
                        customAddress: '',
                        preferredDate: '',
                        notes: '',
                      });
                    }}
                    className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold rounded-lg"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Direct Contact Details & Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact Card */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white border-b border-neutral-800 pb-3">
                SM ENTERPRISES Facility Details
              </h3>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Office & Yard Address:</div>
                    <div className="text-neutral-400 leading-relaxed mt-0.5">
                      {BUSINESS_INFO.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Direct Phone Lines:</div>
                    <a
                      href={`tel:${BUSINESS_INFO.rawPhone}`}
                      className="text-emerald-400 font-bold hover:underline block mt-0.5"
                    >
                      {BUSINESS_INFO.displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">WhatsApp Support:</div>
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.rawPhone}?text=${encodeURIComponent("Hello SM Enterprises, I want to sell scrap materials in Bangalore.")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 font-bold hover:underline block mt-0.5"
                    >
                      {BUSINESS_INFO.displayPhone} (Instant Chat)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Email Inquiries:</div>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-neutral-300 hover:text-white block mt-0.5"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Working Hours:</div>
                    <div className="text-neutral-400 mt-0.5">
                      {BUSINESS_INFO.operatingHours}
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct call banner */}
              <div className="pt-2">
                <a
                  href={`tel:${BUSINESS_INFO.rawPhone}`}
                  className="w-full py-2.5 px-4 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/50 text-emerald-300 font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Us Now for Instant Quote</span>
                </a>
              </div>
            </div>

            {/* Google Maps Integration (Explicit Requirement) */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="p-4 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Location Map: Duo Heights Layout</span>
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    AECS C Block, Chikka Begur, Bengaluru 560114
                  </div>
                </div>

                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Embedded Google Maps Iframe */}
              <div className="h-64 w-full bg-neutral-950 relative">
                <iframe
                  title="SM ENTERPRISES Duo Heights Layout Chikka Begur Bengaluru"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-300"
                />
              </div>

              <div className="p-3 bg-neutral-950 text-[11px] text-neutral-400 flex items-center justify-between">
                <span>Landmark: Near AECS Layout C Block & Chikka Begur Lake Road</span>
                <span className="text-emerald-400 font-medium">Pin: 560114</span>
              </div>
            </div>

          </div>

        </div>

        {/* Local SEO Bangalore FAQ Section (H2 & H3) */}
        <div className="mt-16 pt-12 border-t border-neutral-800">
          <div className="max-w-2xl mb-8">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Got Questions?</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Frequently Asked Questions About Selling Scrap in Bangalore
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Clear answers regarding pricing, weighing scales, pickup areas, and instant payment methods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FAQS.map((faq, index) => (
              <div key={index} className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
                <h3 className="text-sm font-bold text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
