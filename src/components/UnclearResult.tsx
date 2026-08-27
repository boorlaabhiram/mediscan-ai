import React from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  XCircle,
  Eye,
  FileSearch,
  Package,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { MedicineRecognitionResult } from '../types.ts';

interface UnclearResultProps {
  result: MedicineRecognitionResult;
  imageSrc: string;
  onScanAgain: () => void;
}

export const UnclearResult: React.FC<UnclearResultProps> = ({
  result,
  imageSrc,
  onScanAgain,
}) => {
  const isImageUnreadable = result.imageReadable === false;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Top Banner Notice */}
      <div
        className={`border rounded-2xl p-6 sm:p-8 shadow-xs transition-all ${
          isImageUnreadable
            ? 'bg-amber-50/90 border-amber-200 text-amber-950'
            : 'bg-slate-50 border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              isImageUnreadable
                ? 'bg-amber-100 text-amber-900'
                : 'bg-blue-100 text-blue-800'
            }`}
          >
            {isImageUnreadable ? (
              <AlertTriangle className="w-6 h-6 stroke-[2.2]" />
            ) : (
              <FileSearch className="w-6 h-6 stroke-[2.2]" />
            )}
          </div>

          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {isImageUnreadable ? (
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-950">
                  Image Quality: Unreadable
                </span>
              ) : (
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Image Status: Readable
                </span>
              )}
              
              <span className="text-xs text-slate-500 font-medium">
                Identification: <strong className="font-semibold text-slate-700">Not Confirmed</strong>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              {isImageUnreadable
                ? 'Medicine Packaging Text Is Difficult to Read'
                : 'Medicine Identification Inconclusive'}
            </h2>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
              {result.reason ||
                result.message ||
                (isImageUnreadable
                  ? 'The medicine text is difficult to read. Try taking a closer, well-lit photo of the label.'
                  : 'The image is sharp and readable, but the specific medicine could not be reliably identified from appearance or markings alone.')}
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Image Evidence Review + Contextual Guidance */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Scanned Image Preview */}
        <div className="md:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-slate-400" />
              Uploaded Photo
            </h3>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                isImageUnreadable
                  ? 'bg-amber-50 text-amber-800'
                  : 'bg-emerald-50 text-emerald-800'
              }`}
            >
              {isImageUnreadable ? 'Blur/Lighting Issue' : 'Sharp Image'}
            </span>
          </div>

          <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-200 aspect-4/3 flex items-center justify-center relative">
            <img
              src={imageSrc}
              alt="Uploaded medicine for inspection"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <p className="text-[11px] text-slate-500 text-center leading-relaxed">
            {isImageUnreadable
              ? 'Label typography or imprint text was not legible.'
              : 'Image is legible, but primary drug name or formulation packaging was missing.'}
          </p>
        </div>

        {/* Why this happened & Specific next steps */}
        <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            
            <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
              <ShieldAlert className="w-4 h-4 text-slate-500" />
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                {isImageUnreadable
                  ? 'How to Capture a Legible Photo'
                  : 'Why Packaging Is Required for Safety'}
              </h3>
            </div>
            
            {isImageUnreadable ? (
              // CASE 1: Truly unreadable photo (blurry / out of focus / dark)
              <div className="space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Our pharmaceutical AI needs to read the printed text on your packaging to avoid dangerous identification errors.
                </p>

                <div className="space-y-2.5 pt-1">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Quick Photography Tips:
                  </h4>

                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-800">Bring Camera Closer:</strong> Position your camera 6–10 inches from the printed text and tap to focus.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-800">Avoid Glare on Foil:</strong> Angle shiny blister foil away from overhead direct lights.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-800">Hold Steady:</strong> Ensure good natural light to prevent shutter blur.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              // CASE 2: Image is readable, but medicine identity is unconfirmed (e.g. loose pills or missing box)
              <div className="space-y-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">Safety Rule:</strong> MediScan AI will never identify a medication solely from loose pill shape or color. Thousands of different medicines share identical round, oval, or white tablet forms.
                </p>

                <div className="space-y-2.5 pt-1">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Recommended Next Steps:
                  </h4>

                  <ul className="space-y-2 text-xs text-slate-600">
                    <li className="flex items-start gap-2">
                      <Package className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-800">Upload the Box or Foil Strip:</strong> Photograph the front or back panel showing the active drug name (e.g., Paracetamol) and dosage strength (e.g., 500mg).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-800">Show Prescription Label:</strong> If in a pharmacy bottle, photograph the white pharmacy sticker with prescription details.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-slate-800">Never Guess Unknown Pills:</strong> If original packaging is lost, please consult a licensed pharmacist for physical verification.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

          </div>

          {/* Contextual Action Button */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
            <button
              id="unclear-retry-btn"
              onClick={onScanAgain}
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {isImageUnreadable ? (
                <>
                  <Camera className="w-4 h-4" />
                  <span>Retake / Upload Clearer Photo</span>
                </>
              ) : (
                <>
                  <Package className="w-4 h-4" />
                  <span>Upload Package Front / Back</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
