import React from 'react';
import { ShieldCheck, X, CheckSquare, AlertTriangle, PhoneCall } from 'lucide-react';
import { MedicineRecognitionResult } from '../types.ts';

interface VerifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: MedicineRecognitionResult;
}

export const VerifyModal: React.FC<VerifyModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150 my-8">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-600/20 text-blue-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">
                Medicine Verification Protocol
              </h3>
              <p className="text-xs text-slate-400">
                Confirming {result.medicineName || 'Medicine'} Before Use
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-sm text-slate-700 max-h-[75vh] overflow-y-auto">
          
          <div className="bg-amber-50 border border-amber-200/80 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong className="font-semibold">Professional Safety Reminder:</strong> AI recognition is not a substitute for clinical verification. Always cross-check the physical medicine with its original packaging, your written prescription, or a licensed pharmacist.
            </p>
          </div>

          {/* Physical Verification Checklist */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Essential Verification Checklist:
            </h4>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <CheckSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">1. Cross-Check Active Ingredients &amp; Strength</strong>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Match the milligram strength (e.g. {result.strength || '500mg'}) with your prescription label.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <CheckSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">2. Inspect Expiration Date &amp; Batch Number</strong>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Never ingest expired medications or medicine with damaged or altered foil blister packs.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <CheckSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">3. Check Tamper-Evident Seals</strong>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Verify that bottle safety rings, outer box seal stickers, or blister foil pockets are intact.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <CheckSquare className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">4. Consult Your Pharmacist with Unknown Pills</strong>
                  <p className="text-slate-500 text-xs mt-0.5">
                    If taking a new generic brand or if the pill appearance differs from your regular refill, call your dispensing pharmacy.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Poison & Urgent Help Contacts */}
          <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2 text-xs">
            <p className="font-bold text-blue-400 flex items-center gap-1.5">
              <PhoneCall className="w-4 h-4" />
              Need Immediate Poison or Prescription Help?
            </p>
            <p className="text-slate-300">
              • <strong>United States:</strong> 1-800-222-1222 (Poison Help)<br />
              • <strong>United Kingdom:</strong> 111 (NHS Non-Emergency)<br />
              • <strong>Canada / International:</strong> Contact local emergency / poison dispatch.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            I Understand &amp; Close
          </button>
        </div>

      </div>
    </div>
  );
};

