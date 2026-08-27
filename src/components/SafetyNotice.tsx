import React from 'react';
import {
  ShieldAlert,
  PhoneCall,
  XCircle,
  CheckCircle2,
  HeartPulse,
} from 'lucide-react';

interface SafetyNoticeProps {
  onStartScanning: () => void;
}

export const SafetyNotice: React.FC<SafetyNoticeProps> = ({ onStartScanning }) => {
  const hotlines = [
    { country: 'United States', service: 'Poison Help Center', number: '1-800-222-1222', emergency: '911' },
    { country: 'United Kingdom', service: 'NHS Non-Emergency / Poison', number: '111', emergency: '999' },
    { country: 'Canada', service: 'Poison Control Center', number: '1-844-POISON-X', emergency: '911' },
    { country: 'European Union', service: 'Emergency Services', number: '112', emergency: '112' },
    { country: 'Australia', service: 'Poisons Information Centre', number: '13 11 26', emergency: '000' },
    { country: 'India', service: 'National Poisons Info Centre', number: '1800-116-117', emergency: '112' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 py-4">
      
      {/* Header */}
      <div className="text-center space-y-2.5 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-semibold">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
          Clinical Safety &amp; Educational Policy
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Medical Safety Guidelines
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          MediScan AI is designed for informational and educational awareness. Read our medical safety standards below.
        </p>
      </div>

      {/* Primary Disclaimer Banner */}
      <div className="bg-rose-50 border border-rose-200/80 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-rose-950">
              Not a Medical Device or Diagnostic System
            </h2>
            <p className="text-xs sm:text-sm text-rose-900 leading-relaxed">
              <strong className="font-semibold">MediScan AI does NOT provide medical advice, diagnosis, or treatment plans.</strong> Always consult a licensed medical doctor, healthcare provider, or registered pharmacist regarding medical conditions, dosing adjustments, or drug interactions.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Hotlines Table */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-5 border border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <PhoneCall className="w-5 h-5 text-blue-400" />
            <h3 className="font-semibold text-base sm:text-lg">
              Poison Control &amp; Emergency Contacts
            </h3>
          </div>
          <span className="text-xs text-slate-400">Available 24/7</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {hotlines.map((h, i) => (
            <div
              key={i}
              className="p-4 bg-slate-800/80 rounded-xl border border-slate-700/80 space-y-1 text-left"
            >
              <p className="text-xs font-bold text-blue-300">{h.country}</p>
              <p className="text-sm font-semibold text-white">{h.number}</p>
              <p className="text-[11px] text-slate-400">
                {h.service} • Emergency: <strong className="text-rose-400">{h.emergency}</strong>
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-400 text-center">
          If you or someone you know may have taken an incorrect medicine or dosage, contact emergency services immediately.
        </p>
      </div>

      {/* What MediScan AI Does vs Does NOT Do */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        
        {/* Strictly Forbidden / Does NOT Do */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-rose-700 font-bold text-sm sm:text-base border-b border-slate-100 pb-3">
            <XCircle className="w-5 h-5" />
            <h3>What We Will NEVER Tell You</h3>
          </div>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>"You definitely have this disease or condition."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>"You should definitely take this medication."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>"This medicine is definitely safe for your specific condition."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>"Stop taking your doctor-prescribed medicine."</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">✕</span>
              <span>"Change your dosage without consulting a doctor."</span>
            </li>
          </ul>
        </div>

        {/* What MediScan AI Provides */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-blue-700 font-bold text-sm sm:text-base border-b border-slate-100 pb-3">
            <CheckCircle2 className="w-5 h-5" />
            <h3>What MediScan AI Does Provide</h3>
          </div>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>OCR reading of visible pharmaceutical packaging and blister text.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>General educational summaries of active ingredients and dosage forms.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Important precautions, contraindications, and known adverse effects.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Standard pharmaceutical storage guidelines and shelf-life precautions.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Verification protocol checklists to empower safe discussions with pharmacists.</span>
            </li>
          </ul>
        </div>

      </div>

    </div>
  );
};

