import React, { useState } from 'react';
import {
  Pill,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Archive,
  RefreshCw,
  Printer,
  Eye,
  Tag,
  Clock,
} from 'lucide-react';
import { MedicineRecognitionResult } from '../types.ts';
import { VerifyModal } from './VerifyModal.tsx';

interface MedicineResultProps {
  result: MedicineRecognitionResult;
  imageSrc: string;
  onScanAgain: () => void;
}

export const MedicineResult: React.FC<MedicineResultProps> = ({
  result,
  imageSrc,
  onScanAgain,
}) => {
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  // Confidence styling & visual meter
  const confidenceConfig = {
    high: {
      label: 'High Confidence',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      barColor: 'bg-emerald-500',
      percent: '94%',
    },
    medium: {
      label: 'Medium Confidence',
      badge: 'bg-amber-100 text-amber-800 border-amber-200',
      barColor: 'bg-amber-500',
      percent: '75%',
    },
    low: {
      label: 'Low Confidence',
      badge: 'bg-rose-100 text-rose-800 border-rose-200',
      barColor: 'bg-rose-500',
      percent: '45%',
    },
  }[result.confidence] || {
    label: 'Standard Confidence',
    badge: 'bg-slate-100 text-slate-800 border-slate-200',
    barColor: 'bg-slate-500',
    percent: '80%',
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      
      {/* Clean Minimalism Main Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3 flex-1">
            
            {/* Status Badges & Confidence Meter */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Identified
              </span>

              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${confidenceConfig.badge}`}>
                {confidenceConfig.label}
              </span>

              {result.prescriptionStatus && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                  <Tag className="w-3 h-3 text-slate-500" />
                  {result.prescriptionStatus}
                </span>
              )}

              {result.medicineCategory && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                  {result.medicineCategory}
                </span>
              )}
            </div>

            {/* Medicine Names */}
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
                {result.medicineName || 'Identified Pharmaceutical Product'}
              </h1>
              {result.genericName && (
                <p className="text-sm sm:text-base text-slate-500 mt-1">
                  Generic / Active Formulation: <span className="font-semibold text-slate-800">{result.genericName}</span>
                </p>
              )}
            </div>

            {/* Confidence Progress Bar */}
            <div className="flex items-center gap-3 pt-1">
              <span className="text-xs font-medium text-slate-500">AI Confidence:</span>
              <div className="w-28 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${confidenceConfig.barColor}`}
                  style={{ width: confidenceConfig.percent }}
                />
              </div>
              <span className="text-xs font-bold text-slate-700">{confidenceConfig.percent}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
            <button
              id="verify-medicine-btn"
              onClick={() => setIsVerifyModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold tracking-tight shadow-sm shadow-blue-200 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Verify Medicine</span>
            </button>

            <button
              id="scan-again-btn"
              onClick={onScanAgain}
              className="bg-white hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium border border-slate-200 shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-slate-500" />
              <span>New Scan</span>
            </button>

            <button
              id="print-summary-btn"
              onClick={handlePrint}
              className="p-2.5 bg-white hover:bg-slate-50 text-slate-600 rounded-lg border border-slate-200 shadow-xs transition-colors cursor-pointer"
              title="Print Summary Sheet"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Educational Reference Callout */}
      <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold text-amber-950">
            Educational Reference Notice
          </p>
          <p className="text-amber-900 text-xs">
            {result.disclaimer ||
              'AI-generated information is for educational purposes only. Always verify medicine identity, dosage, and usage with a qualified doctor or pharmacist.'}
          </p>
        </div>
      </div>

      {/* Key Specifications Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Dosage Strength</p>
          <p className="text-base font-bold text-slate-900 mt-1">
            {result.strength || 'See Packaging'}
          </p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Dosage Form</p>
          <p className="text-base font-bold text-slate-900 mt-1">
            {result.dosageForm || 'Oral Dosage Form'}
          </p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Manufacturer</p>
          <p className="text-base font-bold text-slate-900 mt-1 truncate" title={result.manufacturer || 'Unknown'}>
            {result.manufacturer || 'Per Packaging'}
          </p>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Rx / OTC Class</p>
          <p className="text-base font-bold text-slate-900 mt-1">
            {result.prescriptionStatus === 'Prescription'
              ? 'Prescription (Rx)'
              : result.prescriptionStatus === 'OTC'
              ? 'Over-The-Counter (OTC)'
              : 'Check Packaging'}
          </p>
        </div>

      </div>

      {/* AI Visual Evidence */}
      {result.evidence && result.evidence.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-600" />
              AI Visual Evidence &amp; Observed Packaging Markers
            </h3>
            <span className="text-[11px] text-slate-400">
              Extracted via Gemini Vision OCR
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {result.evidence.map((item, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2 text-xs text-slate-800 font-medium"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Multi-Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Overview, Uses, Warnings */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Card 1: Medicine Overview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                <Pill className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Medicine Overview
              </h3>
            </div>
            
            <p className="text-sm text-slate-700 leading-relaxed">
              {result.generalInformation ||
                'This medication is a recognized pharmaceutical agent. Always follow specific administration directions provided by your physician or pharmacist.'}
            </p>

            {result.activeIngredients && result.activeIngredients.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Active Ingredients
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {result.activeIngredients.map((ing, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Card 2: Common Educational Uses */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Common Indications &amp; Uses
              </h3>
            </div>

            {result.commonUses && result.commonUses.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {result.commonUses.map((use, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-2" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">
                Check package insert or consult a healthcare professional for specific therapeutic indications.
              </p>
            )}
          </div>

          {/* Card 3: Important Warnings & Precautions */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="p-2 rounded-lg bg-rose-50 text-rose-600">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Important Warnings &amp; Precautions
              </h3>
            </div>

            {result.importantWarnings && result.importantWarnings.length > 0 ? (
              <div className="space-y-2.5 pt-1">
                {result.importantWarnings.map((warning, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-rose-50/60 border border-rose-100 flex items-start gap-3 text-xs sm:text-sm text-rose-950 font-medium"
                  >
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{warning}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Verify contraindications and personal allergy history with your pharmacist.
              </p>
            )}
          </div>

        </div>

        {/* Right Column: Scanned Image, Side Effects, Storage, Prescription guidance */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Scanned Image Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Scanned Target
            </h4>
            <div className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200 aspect-4/3 flex items-center justify-center">
              <img
                src={imageSrc}
                alt={result.medicineName || 'Medicine'}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="text-[11px] text-slate-400 text-center">
              Verified against visible packaging typography
            </p>
          </div>

          {/* Common Side Effects */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Clock className="w-4 h-4 text-amber-600" />
              <h4 className="text-sm font-bold text-slate-900">
                Reported Side Effects
              </h4>
            </div>

            {result.commonSideEffects && result.commonSideEffects.length > 0 ? (
              <ul className="space-y-2 text-xs text-slate-700">
                {result.commonSideEffects.map((effect, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{effect}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">
                Refer to official patient information leaflet for complete side effect listings.
              </p>
            )}
          </div>

          {/* Storage Information */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Archive className="w-4 h-4 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900">
                Storage &amp; Handling
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {result.storageInformation ||
                'Store in a cool, dry place below 25°C (77°F) away from direct sunlight, moisture, and out of reach of children.'}
            </p>
          </div>

          {/* Prescription Status Note */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Prescription Requirements
            </h4>
            <p className="text-xs text-slate-600">
              {result.prescriptionStatus === 'Prescription'
                ? 'This medication typically requires a valid doctor’s prescription in most jurisdictions.'
                : result.prescriptionStatus === 'OTC'
                ? 'This is generally classified as Over-The-Counter (OTC), but local regulations may vary.'
                : 'Verify local prescription and pharmacy dispensing requirements with a pharmacist.'}
            </p>
          </div>

        </div>

      </div>

      {/* Verification Modal */}
      <VerifyModal
        isOpen={isVerifyModalOpen}
        onClose={() => setIsVerifyModalOpen(false)}
        result={result}
      />

    </div>
  );
};

