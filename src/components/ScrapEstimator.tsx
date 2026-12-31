import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { SCRAP_CALCULATOR_RATES } from '../data/scrapData';

interface ScrapEstimatorProps {
  onProceedToEnquiry: (materialName: string, quantity: string) => void;
}

export const ScrapEstimator: React.FC<ScrapEstimatorProps> = ({ onProceedToEnquiry }) => {
  const [selectedRateId, setSelectedRateId] = useState<string>(SCRAP_CALCULATOR_RATES[0].id);
  const currentItem = SCRAP_CALCULATOR_RATES.find(item => item.id === selectedRateId) || SCRAP_CALCULATOR_RATES[0];
  const [weight, setWeight] = useState<number>(currentItem.defaultWeight);

  const handleSelectMaterial = (id: string) => {
    setSelectedRateId(id);
    const item = SCRAP_CALCULATOR_RATES.find(i => i.id === id);
    if (item) {
      setWeight(item.defaultWeight);
    }
  };

  const minEstimatedPayout = currentItem.minRate * weight;
  const maxEstimatedPayout = currentItem.maxRate * weight;

  return (
    <section className="py-12 bg-neutral-900/60 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span>Interactive Tool</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Scrap Rate Calculator Bangalore
          </h2>
          <p className="text-sm text-neutral-400 mt-1">
            Check current indicative market scrap values and estimate your instant payout before booking doorstep pickup.
          </p>
        </div>

        {/* Calculator Container */}
        <div className="mt-8 bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Step 1 & 2: Material & Weight Selection */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider mb-3">
                  1. Select Scrap Material Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SCRAP_CALCULATOR_RATES.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelectMaterial(item.id)}
                      className={`text-left p-3 rounded-lg border text-xs font-medium transition-all ${
                        selectedRateId === item.id
                          ? 'bg-emerald-950/70 border-emerald-500 text-white shadow-sm ring-1 ring-emerald-500/50'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-850'
                      }`}
                    >
                      <div className="font-semibold truncate">{item.name}</div>
                      <div className="text-[11px] text-emerald-400 mt-1">
                        ₹{item.minRate} - ₹{item.maxRate}/{item.unit}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight Adjustment */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="scrap-weight-input" className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                    2. Approximate Weight / Quantity ({currentItem.unit})
                  </label>
                  <span className="text-xs text-neutral-400">
                    Enter expected quantity
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <input
                      id="scrap-weight-input"
                      type="number"
                      min={1}
                      max={currentItem.unit === 'tonne' ? 100 : 10000}
                      value={weight}
                      onChange={(e) => setWeight(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 text-lg font-bold text-white tabular-nums focus:outline-none focus:border-emerald-500"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-neutral-400">
                      {currentItem.unit}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    {[10, 50, 100, 500].map((quickAdd) => (
                      <button
                        key={quickAdd}
                        type="button"
                        onClick={() => setWeight(quickAdd)}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                          weight === quickAdd
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white'
                        }`}
                      >
                        {quickAdd} {currentItem.unit === 'tonne' ? 'T' : 'kg'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Assurance note */}
              <div className="flex items-start gap-2 text-xs text-neutral-400 bg-neutral-900/60 p-3 rounded-lg border border-neutral-800/80">
                <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  Rates are calculated based on Bangalore daily metal market indices. Final weight will be verified transparently using certified electronic scales at your location.
                </span>
              </div>
            </div>

            {/* Right: Calculated Payout Card */}
            <div className="lg:col-span-5 bg-gradient-to-b from-neutral-900 to-neutral-950 border border-emerald-900/40 rounded-xl p-6 relative overflow-hidden">
              <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                Estimated Instant Payout
              </div>
              <div className="text-xs text-neutral-400">
                For {weight} {currentItem.unit} of {currentItem.name}
              </div>

              <div className="my-6">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight tabular-nums">
                  ₹{minEstimatedPayout.toLocaleString('en-IN')} – ₹{maxEstimatedPayout.toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Immediate UPI / IMPS / Cash on spot</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-neutral-300 border-t border-neutral-800 pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Free Doorstep Pickup:</span>
                  <span className="text-white font-medium">Included (Bengaluru)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Labor & Loading:</span>
                  <span className="text-white font-medium">100% Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Weighing Method:</span>
                  <span className="text-white font-medium">Digital LED Scale</span>
                </div>
              </div>

              <button
                onClick={() => onProceedToEnquiry(currentItem.name, `${weight} ${currentItem.unit}`)}
                className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-lg shadow-md hover:shadow-emerald-950/40 transition-all flex items-center justify-center gap-2"
              >
                <span>Book Pickup at This Rate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
