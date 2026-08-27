import React, { useEffect, useState } from 'react';
import { Sparkles, Scan, ShieldCheck, FileSearch, CheckCircle2, X } from 'lucide-react';

interface ScannerOverlayProps {
  imageSrc: string;
  onCancelScan?: () => void;
}

const STEPS = [
  { id: 1, label: 'Pre-processing & resizing image payload...', icon: Scan },
  { id: 2, label: 'Extracting medicine text & active ingredients with Gemini...', icon: FileSearch },
  { id: 3, label: 'Analyzing dosage strength & manufacturer markings...', icon: Sparkles },
  { id: 4, label: 'Compiling pharmaceutical safety checklists...', icon: ShieldCheck },
];

export const ScannerOverlay: React.FC<ScannerOverlayProps> = ({ imageSrc, onCancelScan }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-blue-600" />
            Fast Vision Recognition Active
          </div>
        </div>

        {onCancelScan && (
          <button
            onClick={onCancelScan}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-rose-300 bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Cancel Scan</span>
          </button>
        )}
      </div>

      <div className="text-center space-y-2 mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Analyzing Medicine Image...
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          Scanning packaging typography, active molecules, dosage strength, and manufacturer symbols.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Visual Scanner Box with Moving Laser */}
        <div className="md:col-span-6 relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-sm aspect-4/3 flex items-center justify-center">
          <img
            src={imageSrc}
            alt="Scanning target"
            className="w-full h-full object-contain opacity-80 filter brightness-95"
          />

          {/* Clean Medical Laser Scan Beam */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_15px_#60a5fa] animate-[scan_2s_ease-in-out_infinite]" />
            <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
          </div>

          {/* Corner Viewfinder Marks */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-blue-400" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-blue-400" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-blue-400" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-blue-400" />

          {/* Scanner Badge */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-xs border border-blue-500/40 text-[11px] font-mono text-blue-300 flex items-center gap-1.5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            LIVE MULTIMODAL EXTRACTION
          </div>
        </div>

        {/* Multi-step progress list */}
        <div className="md:col-span-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Analysis Pipeline
          </h3>
          
          <div className="space-y-2.5">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;

              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    isCurrent
                      ? 'bg-blue-50/70 border-blue-200 text-blue-950 shadow-xs'
                      : isCompleted
                      ? 'bg-slate-50 border-slate-200 text-slate-700'
                      : 'bg-transparent border-transparent text-slate-400 opacity-60'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isCurrent
                        ? 'bg-blue-600 text-white shadow-xs'
                        : isCompleted
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Icon className={`w-3.5 h-3.5 ${isCurrent ? 'animate-pulse' : ''}`} />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-semibold truncate">
                      {step.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-600 flex items-center gap-2">
            <span className="font-bold text-slate-800 shrink-0">Security:</span>
            <span>Image payload compressed locally before transfer.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
